import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50", { variants: { variant: { primary: "btn-shine bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-3 text-white shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/25", secondary: "border border-border bg-surface px-5 py-3 shadow-sm hover:-translate-y-0.5 hover:border-primary/25 hover:bg-muted", ghost: "px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground" }, size: { default: "min-h-11", icon: "size-11 p-0" } }, defaultVariants: { variant: "primary", size: "default" } });
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;
function Button({ className, variant, size, ...props }: ButtonProps) { return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />; }
export { Button, buttonVariants };
