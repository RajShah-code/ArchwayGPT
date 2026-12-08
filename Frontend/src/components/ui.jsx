import { forwardRef, useId, useState } from 'react';
import { Eye, EyeSlash, CircleNotch } from '@phosphor-icons/react';

const base =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-medium transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-out-expo)] active:translate-y-px disabled:pointer-events-none disabled:opacity-55 select-none';

const variants = {
  primary: 'bg-accent text-paper hover:bg-accent-deep',
  dark: 'bg-ink text-paper hover:bg-[#26302b]',
  quiet: 'text-ink hover:bg-ink/[0.06]',
  outline: 'border border-line-strong bg-sheet text-ink hover:border-ink/40',
  danger: 'bg-danger text-paper hover:bg-[#87291f]',
};

const sizes = {
  sm: 'h-8 px-3 text-[0.8125rem]',
  md: 'h-10 px-4 text-[0.9rem]',
  lg: 'h-12 px-5 text-[0.95rem]',
};

export function Button({ variant = 'primary', size = 'md', loading = false, className = '', children, ...props }) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <CircleNotch size={16} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

export const Field = forwardRef(function Field(
  { label, error, hint, type = 'text', className = '', ...props },
  ref
) {
  const id = useId();
  const [reveal, setReveal] = useState(false);
  const isPassword = type === 'password';
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[0.85rem] font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={isPassword && reveal ? 'text' : type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`h-11 w-full rounded-[var(--radius-control)] border bg-sheet px-3.5 text-[0.95rem] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-200 outline-none focus:border-accent focus:shadow-[0_0_0_3px_var(--color-accent-wash)] ${
            error ? 'border-danger' : 'border-line-strong hover:border-ink/35'
          } ${isPassword ? 'pr-11' : ''}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-[var(--radius-control)] text-muted hover:text-ink"
            aria-label={reveal ? 'Hide password' : 'Show password'}
          >
            {reveal ? <EyeSlash size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-[0.8rem] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[0.8rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
