import { test, expect } from 'bun:test';
import { readCourseText, writeCourseText } from './course-text';

test('legacy plain text remains readable', () => {
  expect(readCourseText('Första raden\nAndra raden').content[1].content[0].text).toBe('Andra raden');
});
test('course formatting preserves heading, paragraph and bullet list', () => {
  const doc = { type: 'doc', content: [
    { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Underrubrik' }] },
    { type: 'paragraph', content: [{ type: 'text', text: 'Brödtext' }] },
    { type: 'bulletList', content: [{ type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Punkt' }] }] }] },
  ] };
  expect(readCourseText(writeCourseText(doc))).toEqual(doc);
});