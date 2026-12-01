import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type CommonProps = {
  variant?: "primary" | "secondary" | "inverse";
};

const variantClasses = {
  primary:
    "border-primary-blue bg-primary-blue text-white hover:bg-dark-blue focus-visible:outline-primary-blue",
  secondary:
    "border-primary-blue bg-transparent text-primary-blue hover:bg-light-blue focus-visible:outline-primary-blue",
  inverse:
    "border-white bg-white text-dark-blue hover:border-light-blue hover:bg-light-blue focus-visible:outline-white",
} as const;

type LinkButtonProps = CommonProps & ComponentPropsWithoutRef<typeof Link>;
type NativeButtonProps = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: never };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex min-h-11 items-center justify-center rounded-full border px-7 py-3 font-sans text-base font-medium transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-md active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses[variant],
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none disabled:active:scale-100",
    className,
  ].join(" ");

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return <button {...props} type={props.type ?? "button"} className={classes} />;
}
