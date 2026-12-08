import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { ArrowUp } from '@phosphor-icons/react';

export const MAX_MESSAGE_LENGTH = 8000;

/**
 * Auto-growing message box. Enter sends, Shift+Enter adds a new line.
 * Used on the landing page and in the chat.
 */
const Composer = forwardRef(function Composer(
  { value, onChange, onSubmit, disabled = false, placeholder = 'Message ArchwayGPT', label = 'Message', autoFocus = false, minRows = 1 },
  ref
) {
  const textareaRef = useRef(null);
  useImperativeHandle(ref, () => textareaRef.current);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 240)}px`;
  }, [value]);

  const trimmed = value.trim();
  const tooLong = value.length > MAX_MESSAGE_LENGTH;
  const canSend = trimmed.length > 0 && !disabled && !tooLong;
  const showCount = value.length > MAX_MESSAGE_LENGTH * 0.85;

  const submit = (e) => {
    e?.preventDefault();
    if (canSend) onSubmit(trimmed);
  };

  return (
    <form
      onSubmit={submit}
      className="group relative rounded-[var(--radius-panel)] border border-line-strong bg-sheet shadow-[var(--shadow-composer)] transition-[border-color,box-shadow] duration-200 focus-within:border-accent focus-within:shadow-[0_0_0_3px_var(--color-accent-wash),var(--shadow-composer)]"
    >
      <label className="sr-only" htmlFor="composer-input">
        {label}
      </label>
      <textarea
        id="composer-input"
        ref={textareaRef}
        value={value}
        rows={minRows}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
        }}
        placeholder={placeholder}
        className="block max-h-60 w-full resize-none bg-transparent px-4 pb-14 pt-3.5 text-[0.975rem] leading-relaxed text-ink outline-none placeholder:text-muted/90"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-3 pb-3 pl-4">
        <span className={`text-[0.75rem] tabular-nums ${tooLong ? 'text-danger' : 'text-muted'}`}>
          {showCount ? `${value.length.toLocaleString()} / ${MAX_MESSAGE_LENGTH.toLocaleString()}` : (
            <span className="hidden sm:inline">
              <kbd className="font-sans">Enter</kbd> to send, <kbd className="font-sans">Shift + Enter</kbd> for a new line
            </span>
          )}
        </span>
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="pointer-events-auto grid size-9 place-items-center rounded-[var(--radius-control)] bg-accent text-paper transition-[background-color,transform,opacity] duration-200 hover:bg-accent-deep active:scale-95 disabled:bg-ink/15 disabled:text-ink/40"
        >
          <ArrowUp size={18} weight="bold" />
        </button>
      </div>
    </form>
  );
});

export default Composer;
