function countCategories(categories) {
    const counts = categories.reduce((accumulator, currentCategory) => {
        if (accumulator[currentCategory]) {
            accumulator[currentCategory] = accumulator[currentCategory] + 1;
        } else {
            accumulator[currentCategory] = 1;
        }

        return accumulator;
    }, {});

    return counts;
}

const input = ["electronics", "clothing", "electronics", "toys", "clothing", "toys", "toys"];

const output = countCategories(input);
console.log(output);
function sortCategoriesByCount(categoryCounts) {
    const entries = Object.entries(categoryCounts);

    const sortedEntries = entries.sort((a, b) => b[1] - a[1]);

    return sortedEntries;
}

const sortedOutput = sortCategoriesByCount(output);
console.log(sortedOutput);