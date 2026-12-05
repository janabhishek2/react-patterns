const getMemoisedFn = function(fn) {
    let cache = new Map();

    function exec(...args) {
        const resp = fn.call({}, ...args);
        const argsConcat = args.join(",");

        if(cache.has(argsConcat)) {
            console.log("Cached entry");
            return cache.get(argsConcat);
            
        }
        cache.set(argsConcat, resp);
        return resp;
    }

    return exec;
}

const square = (n) => n * n;

const memoisedSquare = getMemoisedFn(square);

memoisedSquare(5);
