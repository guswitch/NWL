import { codeToHtml } from "shiki";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export async function CodeBlock({ code, language = "javascript", filename }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: "github-dark",
  });

  return (
    <div className="w-full border border-border-primary rounded-lg overflow-hidden bg-bg-input">
      {filename && (
        <div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary bg-bg-surface">
          <span className="w-2 h-2 rounded-full bg-accent-red" />
          <span className="w-2 h-2 rounded-full bg-accent-amber" />
          <span className="w-2 h-2 rounded-full bg-accent-green" />
          <span className="flex-1" />
          <span className="text-xs text-text-tertiary font-mono">{filename}</span>
        </div>
      )}
      <div className="overflow-x-auto">
        <div
          className="p-3 text-sm font-mono [&_span]:!bg-transparent [&_span]:!text-inherit"
          dangerouslySetInnerHTML={{ __html: html }}
          style={{
            backgroundColor: "transparent",
          }}
        />
      </div>
    </div>
  );
}