import type { ComponentPropsWithoutRef } from "react";
import { buttonClasses } from "./buttonStyles";
import type { ButtonVariant } from "./buttonStyles";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
}

// 1️⃣ A real <button> for actions (submitting a form), unlike ButtonLink which navigates
// 2️⃣ type defaults to "button" instead of the browser default "submit"
//    Why? A button inside a form that forgets to set its type would submit the form by accident
const Button = ({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) => (
  <button
    type={type}
    // 3️⃣ Disabled look: the pointer cursor rule in index.css already skips :disabled buttons
    className={buttonClasses(
      variant,
      `disabled:cursor-not-allowed disabled:opacity-60 ${className}`,
    )}
    {...rest}
  >
    {children}
  </button>
);

export default Button;
