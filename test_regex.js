const code = `print("Hello World")
nota = 10.5
if nota >= 6:
    print("Aprovado")`;

const fix1 = /print\s*\(\s*["']hello world["']\s*\)/i.test(code);
const fix2 = /10\.5/.test(code) && !/10,5/.test(code);
const fix3 = /if\s+nota\s*>=\s*6\s*:/i.test(code) && !/If\s+nota/.test(code);
const fix4 = /print\s*\(\s*["']Aprovado["']\s*\)/i.test(code);

console.log(fix1, fix2, fix3, fix4);
