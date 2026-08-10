const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');

const startIndex = code.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [');
if (startIndex === -1) {
  console.log('Array not found');
  process.exit(1);
}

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

let temples = [];
try {
  temples = new Function('return ' + arrayText)();
} catch (e) {
  console.log('Error parsing array', e);
  process.exit(1);
}

const seen = new Set();
const uniqueTemples = temples.filter(t => {
  if (seen.has(t.name)) return false;
  seen.add(t.name);
  return true;
});

console.log('Removed ' + (temples.length - uniqueTemples.length) + ' duplicate temples.');

// Instead of util.inspect which might mess up formatting, let's just JSON.stringify it with 2 spaces
// and then remove quotes from keys to make it look like normal TS.
let newArrayText = JSON.stringify(uniqueTemples, null, 2);
newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');
// Replace double quotes with single quotes for string values if you want, but JSON uses double quotes which is valid TS.

const newCode = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);

fs.writeFileSync('src/data/mockData.ts', newCode);
console.log('Done rewriting mockData.ts');
