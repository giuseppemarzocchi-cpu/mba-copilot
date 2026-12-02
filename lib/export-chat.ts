/** One chat turn, as the page keeps it (a subset of app/types.ts Message). */
export interface ExportMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: { filename: string; score: number; text?: string }[];
}

/**
 * The conversation as a Markdown study note: each question, its answer, and the
 * documents the answer drew on (filename and relevance), so a student can keep
 * the answer together with where it came from.
 */
export function conversationToMarkdown(messages: ExportMessage[], exportedAt: Date): string {
  const lines: string[] = [
    '# MBA Copilot conversation',
    '',
    `Exported ${exportedAt.toISOString().slice(0, 16).replace('T', ' ')} UTC`,
    '',
  ];
  for (const msg of messages) {
    if (msg.role === 'user') {
      lines.push(`## Q: ${msg.content.trim()}`, '');
      continue;
    }
    lines.push(msg.content.trim(), '');
    if (msg.sources && msg.sources.length > 0) {
      lines.push('**Sources used:**', '');
      for (const s of msg.sources) {
        lines.push(`- ${s.filename} (${Math.round(s.score * 100)}% relevance)`);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}

/** A file name for the export, e.g. mba-copilot-2026-12-02.md. */
export function exportFileName(exportedAt: Date): string {
  return `mba-copilot-${exportedAt.toISOString().slice(0, 10)}.md`;
}
