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