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

fs.mkdirSync(dayDir);

fs.copyFileSync(path.join(__dirname, '../templates/index.js'), path.join(dayDir, 'index.js'));

let testContent = fs.readFileSync(path.join(__dirname, '../templates/index.template-test.js'), 'utf-8');
testContent = testContent.replace('Day X', `Day ${day}`);
fs.writeFileSync(path.join(dayDir, 'index.test.js'), testContent);

fs.writeFileSync(path.join(dayDir, 'input.txt'), '');

console.log(`Successfully set up day ${day}`);
