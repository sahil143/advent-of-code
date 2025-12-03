export const createArrayFromInput = (input) => {
    return input.split('\n').map(i => i.trim());
}