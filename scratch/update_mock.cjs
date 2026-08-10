const fs = require('fs');
let text = fs.readFileSync('src/data/mockData.ts', 'utf8');

const updates = [
  { name: 'Kamakshi', image: './temple-kamakshi.jpg' },
  { name: 'Ranganatha', image: './temple-ranganathaswamy.jpg' },
  { name: 'Vadakkunnathan', image: './temple-vadakkunnathan.jpg' },
  { name: 'Arunachaleswarar', image: './temple-arunachaleswarar.jpg' },
  { name: 'Nataraja', image: './temple-nataraja.jpg' }
];

updates.forEach(update => {
  const re = new RegExp('(name: \\\'.*?' + update.name + '.*?\\\',[^]*?bannerImage: \\\').*?(\\\',)', 'i');
  text = text.replace(re, '$1' + update.image + '$2');
});

fs.writeFileSync('src/data/mockData.ts', text);
console.log('Done!');
