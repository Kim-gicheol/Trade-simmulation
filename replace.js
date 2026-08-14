const fs = require('fs');

let code = fs.readFileSync('app.js', 'utf8');

// 1. Remove emoji from alerts and tradeLog text
code = code.replace(/text:\`.*?\$\{g\.emoji\}.*?\`/g, match => match.replace(/\$\{\w+\.emoji\}/g, ''));
code = code.replace(/text:\`.*?\$\{r\.emoji\}.*?\`/g, match => match.replace(/\$\{\w+\.emoji\}/g, ''));
code = code.replace(/alert\(\`.*?\$\{g\.emoji\}.*?\`\)/g, match => match.replace(/\$\{\w+\.emoji\}\s?/g, ''));
code = code.replace(/alert\(\`.*?\$\{r\.emoji\}.*?\`\)/g, match => match.replace(/\$\{\w+\.emoji\}\s?/g, ''));

// 2. Wrap HTML uses of emoji with the span
const spanWrap = (match, p1) => `<span class="material-symbols-outlined" style="vertical-align:middle;font-size:inherit;">\${${p1}}</span>`;

code = code.replace(/\$\{RESOURCES\[rid\]\.emoji\}/g, spanWrap);
code = code.replace(/\$\{RESOURCES\[r\]\.emoji\}/g, spanWrap);
code = code.replace(/\$\{r\.emoji\}/g, spanWrap);
code = code.replace(/\$\{g\.emoji\}/g, spanWrap);
code = code.replace(/\$\{itemObj\.emoji\}/g, spanWrap);

fs.writeFileSync('app.js', code);
console.log("Done");
