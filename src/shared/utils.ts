import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const tableBackground: string =
  "radial-gradient(ellipse at center, #286346 0%, #17452f 55%, #123524 100%) no-repeat fixed";
