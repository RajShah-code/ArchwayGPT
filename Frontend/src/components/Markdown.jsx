import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy } from '@phosphor-icons/react';

function CodeBlock({ children, className }) {
  const [copied, setCopied] = useState(false);
  const language = /language-([\w-]+)/.exec(className || '')?.[1];
  const code = String(children).replace(/\n$/, '');

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="not-prose overflow-hidden rounded-[var(--radius-control)] border border-[#26302b] bg-[#17201c]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-3.5 py-1.5">
        <span className="font-mono text-[0.72rem] text-[#9fb0a7]">{language || 'code'}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[0.72rem] text-[#9fb0a7] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          {copied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[0.82rem] leading-relaxed text-[#e4ebe7]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const components = {
  // Fenced code arrives as <pre><code class="language-x">…</code></pre>
  pre: ({ children }) => (
    <CodeBlock className={children?.props?.className}>{children?.props?.children}</CodeBlock>
  ),
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

export default function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
