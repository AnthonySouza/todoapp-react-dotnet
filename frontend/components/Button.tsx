import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text: string;
};

export function Button({
  text,
  className = "",
  disabled = false,
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {text}
    </button>
  );
}
