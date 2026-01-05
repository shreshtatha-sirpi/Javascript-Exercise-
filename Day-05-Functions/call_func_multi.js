function repeat(func, times) {
  for (let i = 1; i <= times; i++) {
    func();
  }
}

function sayHi() {
  console.log("Hi");
}

repeat(sayHi, 3);
