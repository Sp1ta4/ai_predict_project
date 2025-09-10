import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export function convertSizeToKb(size: number) {
  const result = size / 1024
  return result.toFixed(2)
}
