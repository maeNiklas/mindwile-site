import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Heading2, Pilcrow, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { readCourseText, writeCourseText } from '@/lib/course-text';

export function CourseTextEditor({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ heading: { levels: [2] }, bold: false, italic: false, strike: false, code: false, codeBlock: false, blockquote: false, horizontalRule: false, orderedList: false, link: false, underline: false })],
    content: readCourseText(value),
    editorProps: { attributes: { id, role: 'textbox', 'aria-multiline': 'true', 'aria-labelledby': `${id}-label`, class: 'min-h-64 px-4 py-3 outline-none break-words [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-medium [&_h2]:my-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li_p]:mb-1' } },
    onUpdate: ({ editor }) => onChange(writeCourseText(editor.getJSON())),
  });
  return <div className="overflow-hidden rounded border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
    <div className="flex gap-1 border-b border-border bg-muted/40 p-2" role="toolbar" aria-label={`Formatera ${id === 'course-text-left' ? 'vänster' : 'höger'} kolumn`}>
      <Button type="button" size="icon" variant={editor?.isActive('heading') ? 'secondary' : 'ghost'} title="Underrubrik" aria-label="Underrubrik" aria-pressed={editor?.isActive('heading') ?? false} onClick={() => editor?.chain().focus().setHeading({ level: 2 }).run()}><Heading2 /></Button>
      <Button type="button" size="icon" variant={editor?.isActive('paragraph') && !editor?.isActive('bulletList') ? 'secondary' : 'ghost'} title="Brödtext" aria-label="Brödtext" onClick={() => { if (editor?.isActive('bulletList')) editor.chain().focus().toggleBulletList().run(); editor?.chain().focus().setParagraph().run(); }}><Pilcrow /></Button>
      <Button type="button" size="icon" variant={editor?.isActive('bulletList') ? 'secondary' : 'ghost'} title="Punktlista" aria-label="Punktlista" aria-pressed={editor?.isActive('bulletList') ?? false} onClick={() => editor?.chain().focus().toggleBulletList().run()}><List /></Button>
    </div>
    <EditorContent editor={editor} />
  </div>;
}