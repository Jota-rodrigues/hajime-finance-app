import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#07151b', panel: '#0d2028', line: '#21404a', mint: '#6ee7b7', cyan: '#67e8f9' }, boxShadow: { glow: '0 0 30px rgba(110,231,183,.12)' } } }, plugins: [] };
export default config;
