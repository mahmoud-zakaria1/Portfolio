import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary";

// 1️⃣ Extend the native <a> props instead of listing them by hand
//    Why? href, download, target, rel, onClick and aria-* all work automatically, with correct types
interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: Variant;
}

const baseStyles =
  "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// 2️⃣ Variants live in one object
//    Why Record<Variant, string>? TypeScript forces you to define styles for every variant you declare
const variantStyles: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-fg/85",
  secondary: "border border-border text-fg hover:border-fg-muted",
};

// 3️⃣ It renders an <a>, not a <button>
//    Why? These actions navigate (scroll to a section, download a file), and links are the correct semantic element for that
const ButtonLink = ({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) => (
  <a
    className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    {...rest}
  >
    {children}
  </a>
);

export default ButtonLink;
