import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { performance } from 'perf_hooks';
import { ArrayUtils } from '@advent/js-utils'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const findHighestJoltageInBatteryBank = (bank, numberOfBatteriesToTurnOn) => {
  const highestjoltage = Array.from({ length: numberOfBatteriesToTurnOn }, () => 0);
  const totalNumberOfBatteriesInBank = bank.length;
  let currentBatteryIndex = 0;
  for (let i = 0; i < totalNumberOfBatteriesInBank; i++) {
    const remainingBatteries = totalNumberOfBatteriesInBank - i;
    const joltage = bank[i];
    // console.log('Joltage:', joltage, 'currentBatteryIndex:', currentBatteryIndex, 'remainingBatteries:', remainingBatteries, 'numberOfBatteriesToTurnOn:',  numberOfBatteriesToTurnOn - (currentBatteryIndex + 1), 'highestjoltage:', highestjoltage.join(''));
    if (remainingBatteries <= (numberOfBatteriesToTurnOn - (currentBatteryIndex + 1)))
      currentBatteryIndex = currentBatteryIndex < numberOfBatteriesToTurnOn - 1 ? currentBatteryIndex + 1 : currentBatteryIndex;
    if (joltage > highestjoltage[currentBatteryIndex]) {
      highestjoltage[currentBatteryIndex] = joltage;
    }
  }
  // console.log('######', highestjoltage.join(''))
  return Number(highestjoltage.join(''));
}


/**
 * Solves the first part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart1(input) {
  const highestJoltageBatteries = [];
  for (const batteryBank of input) {
    let [firstJoltage, secondJoltage] = [0, 0];
    const lastIndex = batteryBank.length - 1;
    for (let i = 0; i < batteryBank.length; i++) {
      const joltage = batteryBank[i];
      if (joltage > firstJoltage && i !== lastIndex) {
        secondJoltage = 0;
        firstJoltage = joltage
      } else if (joltage > secondJoltage) {
        secondJoltage = joltage;
      }
    }
    highestJoltageBatteries.push(Number([firstJoltage, secondJoltage].join('')));
  }
  return ArrayUtils.addAllItems(highestJoltageBatteries);
}

/**
 * Solves the second part of the problem.
 * @param {string} input - The input string.
 * @returns {number} The solution.
 */
function solvePart2(input) {
  const highestJoltageBatteries = [];
  for (const batteryBank of input) {
    const highestJoltageInBank = findHighestJoltageInBatteryBank(batteryBank, 12);
    highestJoltageBatteries.push(highestJoltageInBank);
  }
  return ArrayUtils.addAllItems(highestJoltageBatteries);
}

const parseInput = (input) => {
  return input.split('\n').map(line => line.split('').map(Number));
}

/**
 * Main function to run the solutions.
 */
function main() {
  // Derive input file name from the script's own name
  const inputFileName = path.basename(__filename, '.js') + '.input.txt';
  const input = fs.readFileSync(path.join(__dirname, inputFileName), 'utf-8');
  console.log(`=========== Day 03 ===========`)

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
