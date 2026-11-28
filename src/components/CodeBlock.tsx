import {
  OriasCodeBlock,
  type OriasCodeBlockProps,
  type OriasCodeBlockTab,
} from '@orias/ui';

export type CodeBlockTab = OriasCodeBlockTab;

export function CodeBlock(props: OriasCodeBlockProps) {
  return <OriasCodeBlock {...props} />;
}
