export const createArrayFromInput = (input) => {
    return input.split('\n').map(i => i.trim());
}

export const ArrayUtils = {};

/**
 * Multiply all items in an array
 */
ArrayUtils.multiplyAllItems = function (array) {
    const givenArray = array;
    let result = 1;
    for (let i = 0; i < givenArray.length; i++) {
        result *= givenArray[i];
    }
    return result;
};

/**
 * Add all items in an array
 */
ArrayUtils.addAllItems = function (array) {
    const givenArray = array;
    let result = 0;
    for (let i = 0; i < givenArray.length; i++) {
        result += givenArray[i];
    }
    return result;
};

export const MatrixUtils = {};

/**
 * [].forEach for Matrix
 */
MatrixUtils.forEach = function (matrix, callbackFn) {
    for (let x = 0; x < matrix.length; x++) {
        for (let y = 0; y < matrix[x].length; y++) {
            callbackFn(matrix[x][y], [x, y], matrix);
        }
    }
};

/**
 * [].map for Matrix
 */
MatrixUtils.map = function (matrix, callbackFn) {
    let result = [...matrix];
    for (let x = 0; x < matrix.length; x++) {
        for (let y = 0; y < matrix[x].length; y++) {
            result[x][y] = callbackFn(matrix[x][y], [x, y], matrix);
        }
    }
    return result;
};

MatrixUtils.elementExistInMatrix = (matrix, [x, y]) => !!(matrix[x] && matrix[x][y]);

const callFnAtCoordinates = (matrix, coordinates, callbackFn) =>
    elementExistInMatrix(matrix, coordinates) &&
    callbackFn(matrix[coordinates[0]][coordinates[1]], coordinates, matrix);

/**
 * traverse adjacent element in matrix
 */
MatrixUtils.adjacentCordinates = function (_, coordinates, callbackFn) {
    const matrix = [..._]
    const [x, y] = coordinates;
    callFnAtCoordinates(matrix, [x, y - 1], callbackFn);
    callFnAtCoordinates(matrix, [x + 1, y], callbackFn);
    callFnAtCoordinates(matrix, [x, y + 1], callbackFn);
    callFnAtCoordinates(matrix, [x - 1, y], callbackFn);
};

/**
 * traverse adjacent element in matrix
 */
MatrixUtils.allAdjacentCordinates = function (_,
    coordinates,
    callbackFn,
) {
    const matrix = [..._];
    const [x, y] = coordinates;
    callFnAtCoordinates(matrix, [x, y - 1], callbackFn);
    callFnAtCoordinates(matrix, [x + 1, y], callbackFn);
    callFnAtCoordinates(matrix, [x, y + 1], callbackFn);
    callFnAtCoordinates(matrix, [x - 1, y], callbackFn);
    callFnAtCoordinates(matrix, [x - 1, y - 1], callbackFn);
    callFnAtCoordinates(matrix, [x + 1, y - 1], callbackFn);
    callFnAtCoordinates(matrix, [x + 1, y + 1], callbackFn);
    callFnAtCoordinates(matrix, [x - 1, y + 1], callbackFn);
};

function callFnAtCoordinatesWithoutMatrix(coordinates, callbackFn) {
    callbackFn(coordinates);
}

/**
 * 
 * @param {[x, y]} coordinates 
 * @param {([x, y]) => {}} callbackFn 
 */

MatrixUtils.allAdjacentCordinatesWithoutMatrix = function (coordinates, callbackFn) {
    const [x, y] = coordinates;
    callFnAtCoordinatesWithoutMatrix([x, y - 1], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x + 1, y], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x, y + 1], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x - 1, y], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x - 1, y - 1], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x + 1, y - 1], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x + 1, y + 1], callbackFn);
    callFnAtCoordinatesWithoutMatrix([x - 1, y + 1], callbackFn);
}

/**
 * [].reduce for matrix
 */
MatrixUtils.reduce = function (_, callbackFn, startValue) {
    const matrix = [..._];
    let accumulator =
        startValue ?? (elementExistInMatrix(matrix, [0, 0]) && matrix[0][0]);
    matrix.ForEach((val, coordinates) => {
        accumulator = callbackFn(accumulator, val, coordinates, matrix);
    });
    return accumulator;
};

/**
 * [].reduce for matrix
 */
MatrixUtils.indexOf = function (_, value) {
    const matrix = [..._];
    for (let x = 0; x < matrix.length; x++) {
        for (let y = 0; y < matrix[x].length; y++) {
            if (matrix[x][y] === value) {
                return [x, y];
            }
        }
    }
    return undefined;
};
