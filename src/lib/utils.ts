import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}// fungsinya adalah untuk menggabungkan beberapa kelas CSS menjadi satu string yang bersih dan teroptimasi.
