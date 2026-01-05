function greetUser(name) {
    return function () {
        console.log("Hello, " + name + "!");
    };
}

const greetAnee = greetUser("Anee");
greetAnee();
