export type ButtonVariant = "primary" | "secondary";

const baseStyles =
  "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// 1️⃣ Variants live in one object
//    Why Record<ButtonVariant, string>? TypeScript forces you to define styles for every variant you declare
const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-fg text-bg hover:bg-fg/85",
  secondary: "border border-border text-fg hover:border-fg-muted",
};

// 2️⃣ One function builds the class string for both <ButtonLink> and <Button>
//    Why extract it? A link-styled-as-button and a real button must look identical,
//    and two copies of the same classes would drift apart over time
export const buttonClasses = (variant: ButtonVariant, className = ""): string =>
  `${baseStyles} ${variantStyles[variant]} ${className}`.trim();
