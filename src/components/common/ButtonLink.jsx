import Link from "next/link";
import { ArrowUpRight } from "./Icon";
import { cn } from "@/lib/utils";

const variants = {
  primary: "btn btn-p",
  ghost: "btn btn-g",
  dark: "btn btn-d",
  outline: "btn btn-o",
};

/** Styled link-button. variant: primary | ghost | dark | outline */
export default function ButtonLink({ href, variant = "primary", arrow = false, magnetic = true, className, children, ...rest }) {
  return (
    <Link href={href} className={cn(variants[variant], magnetic && "mag", className)} {...rest}>
      {children}
      {arrow && <ArrowUpRight />}
    </Link>
  );
}
