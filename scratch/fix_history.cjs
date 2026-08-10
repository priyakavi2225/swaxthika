const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');

const startIndex = code.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [');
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

for(let i = 0; i < 5; i++) {
  temples[i].history = `A magnificent ancient temple located in ${temples[i].city}, dedicated to preserving rich cultural and spiritual heritage.`;
}

// Just to be absolutely safe about duplicates, I'll deduplicate again although they are already gone.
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
console.log('Fixed history and deduplicated!');
