import type { ChangeEvent } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string;
  error?: string;
}

const FormField = ({
  id,
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
  autoComplete,
  error,
}: FormFieldProps) => {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    onChange(event.target.value);
  };

  const errorId = `${id}-error`;

  // 1️⃣ Props shared by the input and the textarea
  //    Why one object? Both elements need identical behavior and accessibility wiring, and this keeps them in sync
  const sharedProps = {
    id,
    name: id,
    value,
    onChange: handleChange,
    autoComplete,
    // 2️⃣ aria-invalid + aria-describedby connect the field to its error message
    //    Why? Screen readers announce "invalid" and read the message when the field gets focus
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: `w-full rounded-md border bg-surface px-3 py-2 text-fg transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
      error ? "border-red-500" : "border-border"
    }`,
  };

  return (
    <div>
      {/* 3️⃣ A real <label> tied to the input with htmlFor
          Why not a placeholder? Placeholders vanish while typing and are not a reliable label (accessibility) */}
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>

      {multiline ? (
        <textarea rows={5} {...sharedProps} />
      ) : (
        <input type={type} {...sharedProps} />
      )}

      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
