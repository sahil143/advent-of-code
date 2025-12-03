import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { performance } from 'perf_hooks';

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

const parseInput = (input) => {
  return input;
}

/**
 * Main function to run the solutions.
 */
function main() {
  // Derive input file name from the script's own name
  const inputFileName = path.basename(__filename, '.js') + '.input.txt';
  const input = fs.readFileSync(path.join(__dirname, inputFileName), 'utf-8');
  console.log(`=========== Day {{dayNumber}} ===========`)

  const parsedInput = parseInput(input)

  console.log('--- Part 1 ---');
  const p1Start = performance.now();
  const p1Solution = solvePart1(parsedInput);
  const p1End = performance.now();
  console.log('Solution:', p1Solution);
  console.log(`Time: ${(p1End - p1Start).toFixed(3)}ms`);

  console.log('\n--- Part 2 ---');
  const p2Start = performance.now();
  const p2Solution = solvePart2(parsedInput);
  const p2End = performance.now();
  console.log('Solution:', p2Solution);
  console.log(`Time: ${(p2End - p2Start).toFixed(3)}ms`);

  console.log('===================================== \n\n')
}

main();
