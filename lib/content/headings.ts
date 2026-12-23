/** "Claude ใช้ฟรีได้ไหม" → "claude-ใช้ฟรีได้ไหม". Same rule for the anchor and the table of contents. */
export function headingId(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

/** The ## headings of a Markdown body, in order, skipping code blocks. */
export function bodyHeadings(body: string): { id: string; text: string }[] {
  return [...body.replace(/```[\s\S]*?```/g, '').matchAll(/^## +(.+)$/gm)].map(m => {
    const text = m[1]!.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim();
    return { id: headingId(text), text };
  });
}
