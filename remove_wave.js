const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/<div class="wave-divider">[\s\S]*?<\/svg><\/div>/g, '');
fs.writeFileSync('index.html', html);
console.log('Waves removed!');
