const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');
const startIndex = code.indexOf('export const INITIAL_TRIPS: Trip[] = [');
if (startIndex === -1) process.exit(1);

let bracketCount = 0;
let endIndex = -1;
const prefixLen = 'export const INITIAL_TRIPS: Trip[] = '.length;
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
let trips = new Function('return ' + arrayText)();
trips = trips.slice(0, 6);

let newArrayText = JSON.stringify(trips, null, 2);
newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');

const newCode = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
fs.writeFileSync('src/data/mockData.ts', newCode);
console.log('Trimmed INITIAL_TRIPS to 6 items.');
