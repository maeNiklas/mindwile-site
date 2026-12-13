import { Fragment } from 'react';
import { readCourseText, type TextNode } from '@/lib/course-text';

function renderNode(node: TextNode, key: number): React.ReactNode {
  const children = Array.isArray(node.content) ? node.content.map(renderNode) : null;
  switch (node.type) {
    case 'text': return <Fragment key={key}>{typeof node.text === 'string' ? node.text : ''}</Fragment>;
    case 'heading': return <h2 key={key} className="mt-7 mb-3 font-sans text-xl !font-medium !tracking-normal text-foreground first:mt-0">{children}</h2>;
    case 'paragraph': return <p key={key} className="mb-4 whitespace-pre-wrap leading-relaxed">{children}</p>;
    case 'bulletList': return <ul key={key} className="mb-4 list-disc space-y-2 pl-6">{children}</ul>;
    case 'listItem': return <li key={key} className="[&>p]:mb-0">{children}</li>;
    case 'hardBreak': return <br key={key} />;
    default: return <Fragment key={key}>{children}</Fragment>;
  }
}
export function CourseText({ value }: { value: string }) {
  return <div className="min-w-0 break-words text-muted-foreground">{readCourseText(value).content?.map(renderNode)}</div>;
}