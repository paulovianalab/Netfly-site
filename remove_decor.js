const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Remove all occurrences of hero-decor divs
html = html.replace(/<div class="hero-decor.*?"><\/div>/g, '');

fs.writeFileSync('index.html', html);
console.log('Removed hero-decor elements!');
