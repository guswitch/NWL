import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function interpolateColor(score: number, maxScore: number): string {
  const percentage = score / maxScore;

  const red = { r: 239, g: 68, b: 68 };
  const amber = { r: 245, g: 158, b: 11 };
  const green = { r: 16, g: 185, b: 129 };

  let r: number, g: number, b: number;

  if (percentage <= 0.4) {
    const t = percentage / 0.4;
    r = Math.round(red.r + (amber.r - red.r) * t);
    g = Math.round(red.g + (amber.g - red.g) * t);
    b = Math.round(red.b + (amber.b - red.b) * t);
  } else {
    const t = (percentage - 0.4) / 0.6;
    r = Math.round(amber.r + (green.r - amber.r) * t);
    g = Math.round(amber.g + (green.g - amber.g) * t);
    b = Math.round(amber.b + (green.b - amber.b) * t);
  }

  return `rgb(${r}, ${g}, ${b})`;
}