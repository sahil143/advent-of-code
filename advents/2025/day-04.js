import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { performance } from 'perf_hooks';
import { MatrixUtils } from '@advent/js-utils';
import { isFloat64Array } from 'util/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


/**
 * Solves the first part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart1(matrix) {
  let numberPosForkCanLift = 0;
  MatrixUtils.forEach(matrix, (_, [x, y]) => {
    let numberOfAdjacentRolls = 0;
    if (matrix[x][y] === '.' || matrix[x][y] === 'x') {
      return;
    }
    MatrixUtils.allAdjacentCordinatesWithoutMatrix([x, y], ([adjX, adjY]) => {
      if (!MatrixUtils.elementExistInMatrix(matrix, [adjX, adjY])) {
        return;
      }
      const val = matrix[adjX][adjY];

      if (val === '@' || val === 'x') {
        numberOfAdjacentRolls += 1;
      }
    })
    if (numberOfAdjacentRolls < 4) {
      numberPosForkCanLift += 1;
      matrix[x][y] = 'x';
    }
  });
  return numberPosForkCanLift;
}

/**
 * Solves the second part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart2(matrix) {
  let result = 0;
  let numberPosForkCanLift = 0;
  while (true) {
    numberPosForkCanLift = solvePart1(matrix);
    result += numberPosForkCanLift;
    if (numberPosForkCanLift === 0) break;
    numberPosForkCanLift = 0;
    MatrixUtils.forEach(matrix, (_, [x, y]) => { if (matrix[x][y] === 'x') matrix[x][y] = '.' })
  }
  return result;
}

const parseInput = (input) => {
  return input.split('\n').map(line => line.trim().split(''));
}

/**
 * Main function to run the solutions.
 */
function main() {
  // Derive input file name from the script's own name
  const inputFileName = path.basename(__filename, '.js') + '.input.txt';
  const input = fs.readFileSync(path.join(__dirname, inputFileName), 'utf-8');
  console.log(`=========== Day 04 ===========`)

  const parsedInput = parseInput(input)

  console.log('--- Part 1 ---');
  const p1Start = performance.now();
  const p1Solution = solvePart1(Array.from(parsedInput));
  const p1End = performance.now();
  console.log('Solution:', p1Solution);
  console.log(`Time: ${(p1End - p1Start).toFixed(3)}ms`);

  console.log('\n--- Part 2 ---');
  const p2Start = performance.now();
  const p2Solution = solvePart2(parseInput(input));
  const p2End = performance.now();
  console.log('Solution:', p2Solution);
  console.log(`Time: ${(p2End - p2Start).toFixed(3)}ms`);

  console.log('===================================== \n\n')
}

main();
