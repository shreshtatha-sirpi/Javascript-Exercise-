function uniqueIdGenerator() {
    let lastId = 0;

    return function () {
        lastId++;
        return lastId;
    };
}

const generateId = uniqueIdGenerator();
console.log(generateId());
console.log(generateId());
console.log(generateId());
