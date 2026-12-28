const fs = require('fs');
const path = require('path');

// Create dist directory
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// Read the index.html file
const indexPath = path.join(__dirname, 'index.html');
const indexContent = fs.readFileSync(indexPath, 'utf8');

// Write to dist/index.html
const distIndexPath = path.join(distDir, 'index.html');
fs.writeFileSync(distIndexPath, indexContent);

console.log('Build completed successfully!');
console.log('Dist folder created with index.html');
console.log('You can now deploy the dist folder to Vercel');