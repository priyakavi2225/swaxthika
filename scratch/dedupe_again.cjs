const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');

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
  
  const seen = new Set();
  const uniqueTemples = temples.filter(t => {
    if (seen.has(t.name)) return false;
    seen.add(t.name);
    return true;
  });

  console.log('Removed ' + (temples.length - uniqueTemples.length) + ' duplicate temples.');

  let newArrayText = JSON.stringify(uniqueTemples, null, 2);
  newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');

  const newCode = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
  fs.writeFileSync('src/data/mockData.ts', newCode);
  console.log('Deduplicated INITIAL_TEMPLES successfully.');
}
