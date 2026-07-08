import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "px-8 py-3 rounded-xl font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-105 hover:shadow-[0_0_35px_rgba(124,58,237,0.5)]",

    secondary:
      "border border-white/20 text-white hover:bg-white/10",
  };

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}