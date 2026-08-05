const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  // Match both './image.jpg' and '/image.jpg'
  const imageRegex = /(['"])(?:\.\/|\/)([a-zA-Z0-9_-]+)\.(jpg|png|jpeg|svg|webp)(['"])/g;
  
  let match;
  let imports = '';
  let updatedContent = content;
  let importMap = new Map();

  while ((match = imageRegex.exec(content)) !== null) {
    const fileName = match[2];
    const ext = match[3];
    const originalString = match[0];
    const importName = `${fileName.replace(/-/g, '_')}Img`;
    
    if (!importMap.has(originalString)) {
      imports += `import ${importName} from '@/src/assets/${fileName}.${ext}';\n`;
      importMap.set(originalString, importName);
    }
  }

  if (importMap.size > 0) {
    for (const [orig, imp] of importMap.entries()) {
      // In TSX, we must replace src="/image.jpg" with src={imageImg}
      // Or in style={{ backgroundImage: `url('/image.jpg')` }}
      // Or in generic places
      // It's safer to just replace the string literal if it's NOT inside a JSX prop?
      // No! Let's do it safely.
      // If it's preceeded by src=, replace src="/image.jpg" with src={importName}
      let newOrigForSrc = `src=${orig}`;
      if (updatedContent.includes(newOrigForSrc)) {
        updatedContent = updatedContent.split(newOrigForSrc).join(`src={${imp}}`);
      }
      
      // If it's preceded by url(, like url('/image.jpg')
      let newOrigForUrl = `url(${orig})`;
      if (updatedContent.includes(newOrigForUrl)) {
        updatedContent = updatedContent.split(newOrigForUrl).join(`url(\${${imp}})`);
      }
      
      // Otherwise replace normally (for arrays/objects in mockData)
      updatedContent = updatedContent.split(orig).join(imp);
    }
    
    const lines = updatedContent.split('\n');
    let lastImportIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim().startsWith('import ')) {
        lastImportIdx = i;
      }
    }
    if (lastImportIdx !== -1) {
      lines.splice(lastImportIdx + 1, 0, imports);
    } else {
      lines.unshift(imports);
    }
    
    fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
    console.log('Updated ' + filePath);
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
