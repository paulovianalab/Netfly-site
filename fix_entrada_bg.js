const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The CSS block for .entrada-hero
// I need to only change advantages_bg.png to entrada_bg.png FOR .entrada-hero
// But wait, the previous regex was global! So .diferenciais and .entrada-hero both got changed!
// Ah, the user said "na primeira padina da escolha dos estados é essa de fundo e nao a escura que colocou, altere."
// So .entrada-hero uses entrada_bg.png
html = html.replace(/\.entrada-hero \{\s*background-image: url\('vantagens_bg\.png'\)/g, ".entrada-hero {\n  background-image: url('entrada_bg.png')");

fs.writeFileSync('index.html', html);
console.log('entrada background fixed!');
