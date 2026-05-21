import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

interface TextInputProps
  extends BaseProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "className"> {
  as?: "input";
}

interface TextareaProps
  extends BaseProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  as: "textarea";
  rows?: number;
}

interface SelectProps
  extends BaseProps,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className"> {
  as: "select";
  options: { value: string; label: string }[];
}

export type InputProps = TextInputProps | TextareaProps | SelectProps;

export const Input = forwardRef<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  InputProps
>(function Input(props, ref) {
  const baseId = useId();
  const id = props.id ?? baseId;
  const hintId = props.hint ? `${id}-hint` : undefined;
  const errorId = props.error ? `${id}-err` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const fieldClass = cn(
    "w-full rounded-lg border-2 border-bone bg-white px-4 py-3 text-base text-ink placeholder:text-muted shadow-sm transition-colors",
    "focus-visible:outline-none focus-visible:border-fire-500 focus-visible:ring-2 focus-visible:ring-fire-500/20",
    props.error && "border-fire-600 focus-visible:border-fire-600",
    props.className,
  );

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {props.label}
        {props.required && (
          <span className="ml-1 text-fire-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {props.as === "textarea" ? (
        <textarea
          {...(props as TextareaProps)}
          ref={ref as React.Ref<HTMLTextAreaElement>}
          id={id}
          rows={(props as TextareaProps).rows ?? 5}
          aria-required={props.required || undefined}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      ) : props.as === "select" ? (
        <select
          {...(props as SelectProps)}
          ref={ref as React.Ref<HTMLSelectElement>}
          id={id}
          aria-required={props.required || undefined}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={describedBy}
          className={fieldClass}
        >
          {(props as SelectProps).options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...(props as TextInputProps)}
          ref={ref as React.Ref<HTMLInputElement>}
          id={id}
          aria-required={props.required || undefined}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      )}

      {props.hint && !props.error && (
        <p id={hintId} className="text-xs text-muted">
          {props.hint}
        </p>
      )}
      {props.error && (
        <p id={errorId} className="text-xs font-medium text-fire-700" role="alert">
          {props.error}
        </p>
      )}
    </div>
  );
});
