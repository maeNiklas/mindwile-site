export const COURSE_TEXT_PREFIX = 'mindwile-richtext:';
export type TextNode = { type: string; text?: string; content?: TextNode[]; attrs?: { level?: number } };
export function readCourseText(value: string): TextNode {
  if (value.startsWith(COURSE_TEXT_PREFIX)) {
    try {
      const parsed = JSON.parse(value.slice(COURSE_TEXT_PREFIX.length));
      if (parsed && parsed.type === 'doc' && Array.isArray(parsed.content)) return parsed;
    } catch { /* Preserve unrecognized text as plain text. */ }
  }
  return { type: 'doc', content: value.split('\n').map(text => ({ type: 'paragraph', content: text ? [{ type: 'text', text }] : [] })) };
}
export function writeCourseText(doc: TextNode): string {
  return COURSE_TEXT_PREFIX + JSON.stringify(doc);
}