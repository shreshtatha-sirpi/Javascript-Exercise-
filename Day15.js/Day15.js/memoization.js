function memoize(fn) {
    let cache = {};

    return function (n) {
        if (cache[n]) {
            return cache[n];
        } else {
            cache[n] = fn(n);
            return cache[n];
        }
    };
}
