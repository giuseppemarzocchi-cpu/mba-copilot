import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conversationToMarkdown, exportFileName } from './export-chat.ts';

const at = new Date('2026-12-02T21:30:00Z');

test('questions become headings and answers list their sources', () => {
  const md = conversationToMarkdown(
    [
      { role: 'user', content: 'What is RAG? ' },
      {
        role: 'assistant',
        content: 'Retrieval Augmented Generation.',
        sources: [{ filename: 'Session 5.pdf', score: 0.812, text: 'ignored' }],
      },
    ],
    at,
  );
  assert.equal(
    md,
    [
      '# MBA Copilot conversation',
      '',
      'Exported 2026-12-02 21:30 UTC',
      '',
      '## Q: What is RAG?',
      '',
      'Retrieval Augmented Generation.',
      '',
      '**Sources used:**',
      '',
      '- Session 5.pdf (81% relevance)',
      '',
    ].join('\n'),
  );
});

test('an answer without sources has no sources block', () => {
  const md = conversationToMarkdown([{ role: 'assistant', content: 'Hi' }], at);
  assert.ok(!md.includes('Sources used'));
});

test('file name carries the date', () => {
  assert.equal(exportFileName(at), 'mba-copilot-2026-12-02.md');
});
