const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');

const missingTemples = [
  // Batch 2
  { name: 'Ekambareswarar Temple', city: 'Kanchipuram', img: './temple-ekambareswarar.jpg' },
  { name: 'Varadharaja Perumal Temple', city: 'Kanchipuram', img: './temple-varadharaja.jpg' },
  { name: 'Kailasanathar Temple', city: 'Kanchipuram', img: './temple-kailasanathar.jpg' },
  { name: 'Kapaleeshwarar Temple', city: 'Chennai', img: './temple-kapaleeshwarar.jpg' },
  { name: 'Marundeeswarar Temple', city: 'Chennai', img: './temple-marundeeswarar.jpg' },
  // Batch 1
  { name: 'Kamakshi Amman Temple', city: 'Kanchipuram', img: './temple-kamakshi.jpg' },
  { name: 'Sri Ranganathaswamy Temple', city: 'Srirangam', img: './temple-ranganathaswamy.jpg' },
  { name: 'Vadakkunnathan Temple', city: 'Thrissur', img: './temple-vadakkunnathan.jpg' },
  { name: 'Arunachaleswarar Temple', city: 'Tiruvannamalai', img: './temple-arunachaleswarar.jpg' },
  { name: 'Nataraja Temple', city: 'Chidambaram', img: './temple-nataraja.jpg' }
];

const startIndex = code.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [');
if(startIndex !== -1) {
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
  
  // Create objects for missing temples using the structure of the first temple
  const template = JSON.parse(JSON.stringify(temples[0]));
  
  const newTempleObjects = missingTemples.map((t, i) => {
    const newObj = JSON.parse(JSON.stringify(template));
    newObj.id = 'trip-auto-restored-' + i;
    newObj.name = t.name;
    newObj.city = t.city;
    newObj.bannerImage = t.img;
    newObj.history = `A magnificent ancient temple located in ${t.city}, dedicated to preserving rich cultural and spiritual heritage.`;
    return newObj;
  });
  
  // Splice them after the first 5 (which are Batch 3)
  temples.splice(5, 0, ...newTempleObjects);
  
  // Deduplicate just in case any were already lingering further down
  const seen = new Set();
  const uniqueTemples = temples.filter(t => {
    if (seen.has(t.name)) return false;
    seen.add(t.name);
    return true;
  });

  let newArrayText = JSON.stringify(uniqueTemples, null, 2);
  newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');

  const newCode = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
  fs.writeFileSync('src/data/mockData.ts', newCode);
  console.log('Restored the 10 previous temples successfully.');
}
