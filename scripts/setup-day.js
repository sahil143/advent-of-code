import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const day = process.argv[2];
const year = process.argv[3] || new Date().getFullYear();

if (!day) {
  console.error('Please provide a day number');
  process.exit(1);
}

const dayFilePath = path.join(__dirname, `../advents/${year}/day-${day}.js`);

fs.mkdirSync(path.dirname(dayFilePath), { recursive: true });

if (fs.existsSync(dayFilePath)) {
  console.error(`File for day ${day} already exists`);
  process.exit(1);
}

// Read template, replace placeholder, and write to new file
const templateContent = fs.readFileSync(path.join(__dirname, '../templates/index.js'), 'utf-8');
const newContent = templateContent.replace('{{dayNumber}}', day);
fs.writeFileSync(dayFilePath, newContent);

fs.writeFileSync(path.join(__dirname, `../advents/${year}/day-${day}.input.txt`), '');

// Update package.json
const packageJsonPath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

// Add the script for the new day
const dayScriptName = `${year}:${day}`;
packageJson.scripts[dayScriptName] = `node advents/${year}/day-${day}.js`;

// Update the 'all-days' script
const allDaysScript = Object.keys(packageJson.scripts)
  .filter(key => key.startsWith(`${year}:`))
  .map(key => key.slice(`${year}:`.length))
  .sort((a, b) => Number(a) - Number(b))
  .map(day => `${year}:${day}`)
  .join(' ');
packageJson.scripts[`all-days:${year}`] = `run-s ${allDaysScript}`;

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log(`Successfully set up day ${day}`);
console.log(`Added script '${dayScriptName}' and updated 'all-days' script in package.json`);
