function getFibonacci(n) {
    let fibMap = new Map();
    
    function computeFib(n) {
        if( n <= 1) return n;

        if(fibMap.has(n)) return fibMap.get(n);

        console.log("Call");
        let computed = computeFib(n-1) + computeFib(n-2);
        fibMap.set(n, computed);

        return computed;
    }

    return computeFib(n);
}

const ans = getFibonacci(6);
