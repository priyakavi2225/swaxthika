const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');
const startIndex = code.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [');
if (startIndex === -1) process.exit(1);

let bracketCount = 0;
let endIndex = -1;
const prefixLen = 'export const INITIAL_TEMPLES: TempleDetail[] = '.length;
for (let i = startIndex + prefixLen; i < code.length; i++) {
  if (code[i] === '[') bracketCount++;
  else if (code[i] === ']') {
    bracketCount--;
    if (bracketCount === 0) {
      endIndex = i;
      break;
    }
  }
}

const arrayText = code.substring(startIndex + prefixLen, endIndex + 1);
let temples = new Function('return ' + arrayText)();

const updates = [
  { name: 'Ekambareswarar Temple', city: 'Kanchipuram', img: './temple-ekambareswarar.jpg' },
  { name: 'Varadharaja Perumal Temple', city: 'Kanchipuram', img: './temple-varadharaja.jpg' },
  { name: 'Kailasanathar Temple', city: 'Kanchipuram', img: './temple-kailasanathar.jpg' },
  { name: 'Kapaleeshwarar Temple', city: 'Chennai', img: './temple-kapaleeshwarar.jpg' },
  { name: 'Marundeeswarar Temple', city: 'Chennai', img: './temple-marundeeswarar.jpg' }
];

for(let i=0; i<5 && i<temples.length; i++) {
  temples[i].name = updates[i].name;
  temples[i].city = updates[i].city;
  temples[i].bannerImage = updates[i].img;
}

let newArrayText = JSON.stringify(temples, null, 2);
newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');

const newCode = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
fs.writeFileSync('src/data/mockData.ts', newCode);
console.log('Done!');
