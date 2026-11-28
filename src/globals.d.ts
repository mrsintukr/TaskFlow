// Allows side-effect stylesheet imports such as `import './index.css'`.
// Vite bundles the CSS at build time; TypeScript only needs to know the import is valid.
// This replaces the `"types": ["vite/client"]` tsconfig entry, which failed to resolve on Vercel.
declare module '*.css';
