'use client';

import { ThemeProvider as NextThemeProvider, ThemeProviderProps } from 'next-themes';
// itu as NextThemesProvider karena kita akan menggunakan ThemeProvider dari library next-themes, tapi kita ingin memberikan nama yang berbeda untuk menghindari konflik dengan nama ThemeProvider yang akan kita buat sendiri nanti.

export function ThemeProvider({ children, ...props}: ThemeProviderProps) { // Kita membuat komponen ThemeProvider yang akan membungkus seluruh aplikasi kita. Komponen ini menerima props children yang merupakan isi dari aplikasi kita, dan props lainnya yang akan diteruskan ke ThemeProvider dari next-themes dan maksud dari ... itu rest operator "Ambil semua properti yang belum diambil dan kumpulkan ke object props.".
    return <NextThemeProvider {...props}>{children}</NextThemeProvider>; // Di sini kita menggunakan ThemeProvider dari next-themes untuk membungkus seluruh aplikasi kita. Dengan begitu, semua komponen di dalam aplikasi kita akan memiliki akses ke tema yang kita atur melalui next-themes.
}