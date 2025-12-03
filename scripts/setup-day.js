import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const day = process.argv[2];

if (!day) {
  console.error('Please provide a day number');
  process.exit(1);
}

const dayDir = path.join(__dirname, `../day-${day}`);

if (fs.existsSync(dayDir)) {
  console.error(`Directory for day ${day} already exists`);
  process.exit(1);
}

// Create directory and create files from templates
fs.mkdirSync(dayDir);

// Read template, replace placeholder, and write to new file
const templateContent = fs.readFileSync(path.join(__dirname, '../templates/index.js'), 'utf-8');
const newContent = templateContent.replace('{{dayNumber}}', day);
fs.writeFileSync(path.join(dayDir, 'index.js'), newContent);

fs.writeFileSync(path.join(dayDir, 'input.txt'), '');

// Update package.json
const packageJsonPath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

// Add the script for the new day
const dayScriptName = day;
packageJson.scripts[dayScriptName] = `node day-${day}/index.js`;

// Update the 'all-days' script
const allDaysScript = Object.keys(packageJson.scripts)
  .filter(key => !isNaN(parseInt(key, 10)))
  .map(key => `npm run ${key}`)
  .join(' && ');
packageJson.scripts['all-days'] = allDaysScript;

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log(`Successfully set up day ${day}`);
console.log(`Added script '${dayScriptName}' and updated 'all-days' script in package.json`);
