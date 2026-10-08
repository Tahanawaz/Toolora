import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
export function ToolIcon({ name, className }: { name: string; className?: string }) { const Icon = (Icons as unknown as Record<string, typeof Icons.Wrench>)[name] ?? Icons.Wrench; return <Icon className={cn("size-5", className)} aria-hidden="true" />; }
