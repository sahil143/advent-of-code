import { solvePart1, solvePart2 } from './index.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Day X', () => {
  let input;

  beforeEach(async () => {
    // Read the input file from the same directory as the test file
    input = await fs.promises.readFile(path.join(__dirname, 'input.txt'), 'utf-8');
  });

  it('should solve part 1', () => {
    // TODO: Write your test here
    expect(solvePart1(input)).toBe(undefined);
  });

  it('should solve part 2', () => {
    // TODO: Write your test here
    expect(solvePart2(input)).toBe(undefined);
  });
});
