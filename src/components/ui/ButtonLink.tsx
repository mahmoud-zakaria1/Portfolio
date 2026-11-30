import type { ComponentPropsWithoutRef } from "react";
import { buttonClasses } from "./buttonStyles";
import type { ButtonVariant } from "./buttonStyles";

// 1️⃣ Extend the native <a> props instead of listing them by hand
//    Why? href, download, target, rel, onClick and aria-* all work automatically, with correct types
interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: ButtonVariant;
}

// 2️⃣ It renders an <a>, not a <button>
//    Why? These actions navigate (scroll to a section, download a file), and links are the correct semantic element for that
const ButtonLink = ({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) => (
  <a className={buttonClasses(variant, className)} {...rest}>
    {children}
  </a>
);

export default ButtonLink;
