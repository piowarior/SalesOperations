import { defineConfig, globalIgnores } from "eslint/config";

// 1. Mengambil aturan bawaan Next.js
import nextVitals from "eslint-config-next/core-web-vitals"; //aturan performa dan best practice Next.js.
import nextTs from "eslint-config-next/typescript"; //aturan tambahan untuk TypeScript.


// 2. Membuat konfigurasi ESLint
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // artinya : Pakai semua aturan bawaan dari Next.js dan TypeScript.
  // Override default ignores of eslint-config-next.
  
  // 3.Mengatur folder yang diabaikan
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]), // Artinya ESLint tidak akan mengecek file-file tersebut.
]);

// 4. Menambahkan aturan baru --{ini gw sendiri yang nambahin}
// mematikan beberapa warning/error ESLint.
eslintConfig.push({
  rules :{
    'react-hooks/exhaustive-deps': 'off', // Kalau fetchData berasal dari luar scope, ESLint bisa bilang "React Hook useEffect has missing dependencies" dengan itu dimatikan peringatan itu dimatikan 
    'react/jsx-key': 'off', // Normalnya:{users.map(user => (<div>{user.name}</div>))} ESLint akan marah :Missing "key" prop Karena seharusnya:{users.map(user => (<div key={user.id}>{user.name}</div>))} makanay di matikan 
    '@typescript-eslint/no-explicit-any': 'off', // Kalau kita pakai tipe any di TypeScript, ESLint biasanya akan marah karena itu bisa menyebabkan masalah di runtime. Dengan aturan ini dimatikan, kita bisa pakai any tanpa peringatan.
    '@typescript-eslint/no-unused-vars': 'off', // Kalau kita punya variabel yang tidak digunakan, ESLint biasanya akan marah karena itu bisa membuat kode berantakan. Dengan aturan ini dimatikan, kita bisa punya variabel yang tidak digunakan tanpa peringatan.'
  }
})

export default eslintConfig;
