import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to process the input
const createArrayFromInput = (input) => input.trim().split('\n');

const valueBetween0and99 = (val, currentPosition) => {
  let correctValue = val;
  let numberOfTimesZeroHit = 0;
  if (correctValue < 1) {
    numberOfTimesZeroHit = Math.floor(Math.abs(correctValue) / 100) + (currentPosition !== 0 ? 1 : 0);
    correctValue = (100 - (Math.abs(correctValue) % 100)) % 100;
  } else if (correctValue > 99) {
    numberOfTimesZeroHit = Math.floor(correctValue / 100);
    correctValue = correctValue % 100;
  }
  return { dialNumber: correctValue, numberOfTimesZeroHitForCurrentIteration: numberOfTimesZeroHit };
};

const getDialPositionNumber = (rotation, currentPosition) => {
  const direction = rotation.split('')[0];
  const numberToRotate = Number(rotation.split('').splice(1).join(''));
  const value = direction === 'L' ? currentPosition - numberToRotate : currentPosition + numberToRotate;
  return valueBetween0and99(value, currentPosition);
}

export function solvePart1(input) {
  const inputArray = createArrayFromInput(input);
  let numberOfTimesZeroHit = 0;
  let lastPostion = 50
  for (let i = 0; i < inputArray.length; i++) {
    const { dialNumber } = getDialPositionNumber(inputArray[i], lastPostion);
    if (dialNumber === 0) {
      numberOfTimesZeroHit += 1;
    }
    lastPostion = dialNumber;
  }
  return numberOfTimesZeroHit;
}

export function solvePart2(input) {
  const inputArray = createArrayFromInput(input);
  let numberOfTimesZeroHit = 0;
  let lastPostion = 50
  for (let i = 0; i < inputArray.length; i++) {
    const { dialNumber, numberOfTimesZeroHitForCurrentIteration } = getDialPositionNumber(inputArray[i], lastPostion);
    numberOfTimesZeroHit += numberOfTimesZeroHitForCurrentIteration;
    lastPostion = dialNumber;
  }
  return numberOfTimesZeroHit;
}

/**
 * Main function to run the solutions.
 */
function main() {
  const inputFileName = path.basename(__filename, '.js') + '.input.txt';
  const input = fs.readFileSync(path.join(__dirname, inputFileName), 'utf-8');

  console.log(`=========== Day 01 ===========`)
  console.log('--- Part 1 ---');
  const p1Start = performance.now();
  const p1Solution = solvePart1(input);
  const p1End = performance.now();
  console.log('Solution:', p1Solution);
  console.log(`Time: ${(p1End - p1Start).toFixed(3)}ms`);

  console.log('\n--- Part 2 ---');
  const p2Start = performance.now();
  const p2Solution = solvePart2(input);
  const p2End = performance.now();
  console.log('Solution:', p2Solution);
  console.log(`Time: ${(p2End - p2Start).toFixed(3)}ms`);
  console.log('=====================================\n\n')
}

main();
