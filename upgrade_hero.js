const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const newHeroCss = `
/* HERO PREMIUM UPGRADE */
.hero-text h1 {
  font-weight: 500 !important;
}
.hero-text h1 span {
  font-weight: 800 !important;
  color: var(--primary);
}

@media(min-width: 992px) {
  .hero {
    background-image: url('hero_bg.png') !important;
    background-size: cover !important;
    background-position: center right !important;
  }
  .hero-image {
    display: none !important;
  }
  .hero-text {
    width: 55% !important;
    max-width: 700px !important;
  }
  .hero-inner {
    justify-content: flex-start !important;
  }
}
`;

// Ensure we only add it once
if (!html.includes('/* HERO PREMIUM UPGRADE */')) {
  html = html.replace('</style>', newHeroCss + '\n</style>');
  fs.writeFileSync('index.html', html);
  console.log('Hero upgraded!');
} else {
  console.log('Already upgraded.');
}
