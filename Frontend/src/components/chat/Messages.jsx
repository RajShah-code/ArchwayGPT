import { useState } from 'react';
import { Check, Copy, ArrowClockwise, WarningCircle } from '@phosphor-icons/react';
import { ArchMark } from '../ArchMark';
import Markdown from '../Markdown';

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[0.78rem] text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
    >
      {copied ? <Check size={14} weight="bold" className="text-accent" /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function UserMessage({ message, onRetry }) {
  return (
    <div className="animate-fade-up flex flex-col items-end">
      <p className="max-w-[min(85%,36rem)] whitespace-pre-wrap rounded-[16px] rounded-br-[5px] bg-well px-4 py-2.5 text-[0.975rem] leading-relaxed text-ink">
        {message.content}
      </p>
      {message.status === 'failed' && (
        <div role="alert" className="mt-2 flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-[0.82rem] text-danger">
          <span className="inline-flex items-center gap-1.5">
            <WarningCircle size={15} /> {message.error || 'No reply was received.'}
          </span>
          <button
            type="button"
            onClick={() => onRetry(message)}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 font-medium text-ink hover:bg-ink/[0.06]"
          >
            <ArrowClockwise size={14} /> Retry
          </button>
        </div>
      )}
    </div>
  );
}

export function AssistantMessage({ message }) {
  return (
    <div className="animate-fade-up flex gap-3.5">
      <ArchMark className="mt-1 size-5 shrink-0" />
      <div className="min-w-0 flex-1">
        <span className="sr-only">ArchwayGPT said:</span>
        <Markdown>{message.content}</Markdown>
        <div className="-ml-2 mt-2">
          <CopyButton text={message.content} />
        </div>
      </div>
    </div>
  );
}

export function ThinkingMessage() {
  return (
    <div className="flex gap-3.5" role="status">
      <ArchMark className="mt-1 size-5 shrink-0 animate-pulse-soft" />
      <div className="flex-1 space-y-2.5 pt-1.5">
        <span className="sr-only">ArchwayGPT is writing a reply</span>
        <div className="h-3 w-[78%] rounded bg-ink/[0.07] animate-pulse-soft" />
        <div className="h-3 w-[64%] rounded bg-ink/[0.07] animate-pulse-soft [animation-delay:150ms]" />
        <div className="h-3 w-[42%] rounded bg-ink/[0.07] animate-pulse-soft [animation-delay:300ms]" />
      </div>
    </div>
  );
}

export function ThreadSkeleton() {
  return (
    <div className="space-y-10" aria-label="Loading conversation">
      <div className="ml-auto h-10 w-[46%] rounded-[16px] bg-ink/[0.06] animate-pulse-soft" />
      <div className="space-y-2.5 pl-9">
        {[92, 85, 70, 88, 40].map((w, i) => (
          <div key={i} className="h-3 rounded bg-ink/[0.07] animate-pulse-soft" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}
