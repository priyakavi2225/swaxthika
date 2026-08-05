const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let updated = content;
  
  updated = updated.replace(/(['"])\/([a-zA-Z0-9_-]+\.(?:jpg|png|jpeg|svg|webp))\1/g, '$1./$2$1');
  
  if (content !== updated) {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log('Fixed relative paths in ' + filePath);
  }
}

function walk(dir) {
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      walk(file);
    } else { 
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        processFile(file);
      }
    }
  });
}

walk('./src');
