import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Solves the first part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart1(input) {
  // TODO: Implement your solution here
  return 0;
}

/**
 * Solves the second part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart2(input) {
  // TODO: Implement your solution here
  return 0;
}

/**
 * Main function to run the solutions.
 */
function main() {
  const input = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf-8');

  console.log(`=========== Day {{dayNumber}} ===========`)
  console.log('--- Part 1 ---');
  console.log('Solution:', solvePart1(input));
  console.log('\n--- Part 2 ---');
  console.log('Solution:', solvePart2(input));
  console.log('=====================================')
}

main();
