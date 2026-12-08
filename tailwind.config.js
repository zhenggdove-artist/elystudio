export default {
  content: ['./index.html', './index.tsx', './components/**/*.tsx', './pages/**/*.tsx'],
  theme: {extend: {
    colors: Object.fromEntries(['primary','secondary','background','surface','accent','line'].map(name => [name, 'var(--color-'+name+')'])),
    fontFamily: {sans: ['var(--ely-sans)'], display: ['var(--ely-text)'], serif: ['var(--ely-text)']},
    letterSpacing: {'widest-xl': '0.2em'}
  }}
};
