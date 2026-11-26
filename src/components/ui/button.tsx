import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50", { variants: { variant: { primary: "bg-indigo-600 px-5 py-3 text-white shadow-sm hover:bg-indigo-700", secondary: "border border-border bg-surface px-5 py-3 shadow-sm hover:bg-muted", ghost: "px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground" }, size: { default: "min-h-11", icon: "size-11 p-0" } }, defaultVariants: { variant: "primary", size: "default" } });
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;
function Button({ className, variant, size, ...props }: ButtonProps) { return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />; }
export { Button, buttonVariants };
