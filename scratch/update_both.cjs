const fs = require('fs');

let code = fs.readFileSync('src/data/mockData.ts', 'utf8');

const updates = [
  { name: 'Parthasarathy Temple', city: 'Chennai', img: './temple-parthasarathy.jpg' },
  { name: 'Palani Murugan Temple', city: 'Palani', img: './temple-palani.jpg' },
  { name: 'Thiruchendur Murugan Temple', city: 'Thiruchendur', img: './temple-thiruchendur.jpg' },
  { name: 'Swamimalai Murugan Temple', city: 'Swamimalai', img: './temple-swamimalai.jpg' },
  { name: 'Pazhamudircholai Murugan Temple', city: 'Madurai', img: './temple-pazhamudircholai.jpg' }
];

// Update INITIAL_TRIPS
let startIndex = code.indexOf('export const INITIAL_TRIPS: TempleTrip[] = [');
if(startIndex !== -1) {
  let bracketCount = 0;
  let endIndex = -1;
  const prefixLen = 'export const INITIAL_TRIPS: TempleTrip[] = '.length;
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
  
  for(let i=0; i<5 && i<trips.length; i++) {
    trips[i].templeName = updates[i].name;
    trips[i].city = updates[i].city;
    trips[i].image = updates[i].img;
    trips[i].description = `Special guided tour to ${updates[i].name} in ${updates[i].city} with priority darshan.`;
  }
  
  let newArrayText = JSON.stringify(trips, null, 2);
  newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');
  code = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
}

// Update INITIAL_TEMPLES
startIndex = code.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [');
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
  
  for(let i=0; i<5 && i<temples.length; i++) {
    temples[i].name = updates[i].name;
    temples[i].city = updates[i].city;
    temples[i].bannerImage = updates[i].img;
    temples[i].history = `A magnificent ancient temple located in ${updates[i].city}, dedicated to preserving rich cultural and spiritual heritage.`;
  }
  
  let newArrayText = JSON.stringify(temples, null, 2);
  newArrayText = newArrayText.replace(/"([^"]+)":/g, '$1:');
  code = code.substring(0, startIndex + prefixLen) + newArrayText + code.substring(endIndex + 1);
}

fs.writeFileSync('src/data/mockData.ts', code);
console.log('Successfully updated mockData.ts');
