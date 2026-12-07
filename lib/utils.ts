import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export const DIFFICULTY_STYLES: Record<string, string> = {
  EASY: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  MEDIUM: "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  HARD: "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400",
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
