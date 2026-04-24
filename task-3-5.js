const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
console.log(compose(n => n * 2, n => n + 5)(3))