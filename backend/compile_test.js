const fs = require('fs');
const path = require('path');
const babel = require('@babel/standalone');

try {
  const htmlContent = fs.readFileSync(path.join(__dirname, 'admin.html'), 'utf8');

  // Extract script content
  const scriptMatch = htmlContent.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);

  if (!scriptMatch) {
    console.error('Babel script tag not found in admin.html!');
    process.exit(1);
  }

  const jsCode = scriptMatch[1];
  console.log('Compiling script with Babel standalone...');
  
  const result = babel.transform(jsCode, {
    presets: ['react', 'env'],
    plugins: []
  });
  
  console.log('Babel compilation succeeded without syntax errors!');
  console.log('Compiled output sample (first 100 characters):');
  console.log(result.code.substring(0, 500));
} catch (error) {
  console.error('Babel compilation failed!');
  console.error(error.message);
  if (error.loc) {
    console.error(`Error at line ${error.loc.line}, column ${error.loc.column}`);
    // Print the lines around the error
    const lines = jsCode.split('\n');
    const start = Math.max(0, error.loc.line - 5);
    const end = Math.min(lines.length, error.loc.line + 5);
    for (let i = start; i < end; i++) {
      console.error(`${i + 1}: ${lines[i]}`);
    }
  }
  process.exit(1);
}
