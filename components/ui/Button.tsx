import type { ButtonHTMLAttributes } from "react";

type Variant = "default" | "primary" | "ghost";
type Size = "default" | "sm" | "lg";

export function Button({
  variant = "default",
  size = "default",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  const cls = ["btn", variant !== "default" ? variant : "", size !== "default" ? size : "", className]
    .filter(Boolean)
    .join(" ");
  return <button className={cls} {...props} />;
}
