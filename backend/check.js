const fs = require('fs');
const path = require('path');

const htmlContent = fs.readFileSync(path.join(__dirname, 'admin.html'), 'utf8');

const scriptMatch = htmlContent.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);
if (!scriptMatch) {
  console.log('Script tag not found!');
  process.exit(1);
}

const jsCode = scriptMatch[1];

// Find all tags starting with capital letters
// e.g. <Icons.Leaf, <React.Fragment, <AdminApp, etc.
const tagRegex = /<([A-Z][a-zA-Z0-9\.]*)/g;
let match;
const tags = new Set();

while ((match = tagRegex.exec(jsCode)) !== null) {
  tags.add(match[1]);
}

console.log('Detected custom JSX components/tags:');
tags.forEach(t => console.log('-', t));
