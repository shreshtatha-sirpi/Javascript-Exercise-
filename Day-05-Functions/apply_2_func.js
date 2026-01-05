function applyFunctions(f1, f2, value) {
  let result = f1(value);
  return f2(result);
}

function double(x) {
  return x * 2;
}

function square(x) {
  return x * x;
}

console.log(applyFunctions(double, square, 3));
