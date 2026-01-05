function outerFunction() {
    let message = "Hello from outer function";

    function innerFunction() {
        return message; // accessing outer variable
    }

    return innerFunction;
}

const resultFunc = outerFunction();
console.log(resultFunc());
