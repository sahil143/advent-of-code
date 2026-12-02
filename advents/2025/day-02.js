import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const checkIfRepeatingSequence = (input) => {
  const numbers = input.toString();
  if (numbers[0] === '0') {
    return true;
  }
  const n = numbers.length;
  for (let i = 0; i <= n / 2; i++) {
    if (n % i === 0) {
      const subString = numbers.slice(0, i);
      const repeatedString = subString.repeat(n / i);
      if (repeatedString === numbers) {
        return true;
      }
    }
  }
  return false;
}

const checkIfElfMadeAInvalidNumbers = (input) => {
  const number = input.toString();
  if (number[0] === '0') {
    return true;
  }
  if (number.length % 2 === 0 && number.slice(0, (number.length / 2)) === number.slice((number.length / 2))) {
    return true
  }

  return false;
}

/**
 * Solves the first part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart1(input) {
  let sumOfInvalidNumbers = 0;
  let numberOfInvalidNoFound = 0;
  for (const [start, end] of input) {
    for (let i = start; i <= end; i++) {
      if (checkIfElfMadeAInvalidNumbers(i)) {
        sumOfInvalidNumbers += i;
        numberOfInvalidNoFound += 1;
      }
    }
  }
  console.log('Number of Invalid Ids found:', numberOfInvalidNoFound);
  return sumOfInvalidNumbers;
}

/**
 * Solves the second part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart2(input) {
  let sumOfInvalidNumbers = 0;
  let numberOfInvalidNoFound = 0;
  for (const [start, end] of input) {
    for (let i = start; i <= end; i++) {
      if (checkIfRepeatingSequence(i, true)) {
        sumOfInvalidNumbers += i;
        numberOfInvalidNoFound += 1;
      }
    }
  }
  console.log('Number of Invalid Ids found:', numberOfInvalidNoFound);
  return sumOfInvalidNumbers;
}

const parseInput = (i) => i.split(',').map((r) => [Number(r.split('-')[0]), Number(r.split('-')[1])]);

/**
 * Main function to run the solutions.
 */
function main() {
  const inputFileName = path.basename(__filename, '.js') + '.input.txt';
  const input = fs.readFileSync(path.join(__dirname, inputFileName), 'utf-8');
  const parsedInput = parseInput(input);

  console.log(`=========== Day 02 ===========`)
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
  console.log('=====================================\n\n')
}

main();
