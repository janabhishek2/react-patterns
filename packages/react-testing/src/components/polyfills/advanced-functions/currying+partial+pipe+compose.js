const curry = (a) => {
    return function(b) {
        return a + b;
    }
}

// f(g(h(x)))

const compose = (...fns) => {
    return function(val) {
        return fns.reduceRight((acc, curr) => curr(acc), val);
    }
}

const pipe = (...fns) => {
    return function(val) {
        return fns.reduce((acc, curr) => {
            return curr(acc);
        }, val);
    }
}

const add5 = (a) => a+5;
const multiply2 = (b) => b*2;

const composed = pipe(multiply2, add5);


const add = (a, b, c) => a +b +c;

const partialAdd = (fn, ...fixedArgs) => {
    return function(...remArgs) {
        return fn(...fixedArgs, ...remArgs);
    }
}