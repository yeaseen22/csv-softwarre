import fs from 'fs-extra';
import path from 'path';
import csv from 'csv-parser';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function processSpinSyntax(text) {
  const spinPattern = /\[\[\s*([^\]]+?)\s*\]\]/g;
  return text.replace(spinPattern, (match, options) => {
    const choices = options.split('|').map(s => s.trim());
    return choices[Math.floor(Math.random() * choices.length)];
  });
}

function replaceTemplateVars(text, data) {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
    return data[key] || match;
  });
}

function processTemplate(template, data) {
  let processed = processSpinSyntax(template);
  processed = replaceTemplateVars(processed, data);
  return processed;
}

const reactTemplate = {
  'package.json': (domain) => `{
  "name": "${domain}",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.0"
  }
}`,
  
  'vite.config.js': () => `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5000
  }
});`,
  
  'index.html': () => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Website</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
  
  'src/main.jsx': () => `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
  
  'src/App.jsx': (data) => {
    const heroText = processTemplate('[[ Quick | Fast | Speedy ]] delivery service in dhaka.', data);
    const phone = data.phone;
    const address = data.address;
    
    return `function App() {
  return (
    <div className="app">
      <section className="hero">
        <h1>${heroText}</h1>
      </section>
      <section className="contact">
        <p>Phone: ${phone}</p>
        <p>Address: ${address}</p>
      </section>
    </div>
  );
}

export default App;`;
  },
  
  'src/index.css': () => `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.hero {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
}

.hero h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1a1a1a;
  max-width: 800px;
}

.contact {
  padding: 2rem;
  background-color: #f5f5f5;
  border-top: 1px solid #e0e0e0;
}

.contact p {
  margin-bottom: 0.5rem;
  font-size: 1rem;
  color: #333;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 1.75rem;
  }
}`
};

async function generateWebsite(websiteData) {
  const buildDir = path.join(process.cwd(), 'build', websiteData.domain);
  
  console.log(`Generating website for ${websiteData.domain}...`);
  
  await fs.ensureDir(buildDir);
  
  await fs.writeFile(
    path.join(buildDir, 'package.json'),
    reactTemplate['package.json'](websiteData.domain)
  );
  
  await fs.writeFile(
    path.join(buildDir, 'vite.config.js'),
    reactTemplate['vite.config.js']()
  );
  
  await fs.writeFile(
    path.join(buildDir, 'index.html'),
    reactTemplate['index.html']()
  );
  
  await fs.ensureDir(path.join(buildDir, 'src'));
  
  await fs.writeFile(
    path.join(buildDir, 'src', 'main.jsx'),
    reactTemplate['src/main.jsx']()
  );
  
  await fs.writeFile(
    path.join(buildDir, 'src', 'App.jsx'),
    reactTemplate['src/App.jsx'](websiteData)
  );
  
  await fs.writeFile(
    path.join(buildDir, 'src', 'index.css'),
    reactTemplate['src/index.css']()
  );
  
  console.log(`✓ Generated ${websiteData.domain}`);
}

async function main() {
  const csvPath = path.join(process.cwd(), 'websites.csv');
  const websites = [];
  
  await fs.ensureDir(path.join(process.cwd(), 'build'));
  
  const stream = fs.createReadStream(csvPath).pipe(csv());
  
  for await (const row of stream) {
    websites.push(row);
  }
  
  console.log(`Found ${websites.length} websites to generate\n`);
  
  for (const website of websites) {
    await generateWebsite(website);
  }
  
  console.log(`\n✓ All websites generated successfully!`);
  console.log(`\nOutput directory: ${path.join(process.cwd(), 'build')}`);
  console.log(`\nTo run a generated website:`);
  console.log(`  cd build/<domain>`);
  console.log(`  npm install`);
  console.log(`  npm run dev`);
}

main().catch(console.error);
