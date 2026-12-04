const arr = [5, 4, 3, 2, 1];

const getSumOfNonAdjacentElements = function(arr, i) {
    let n = arr.length;

    // base
    if(i>=n) return 0;

    // take current element: add and switch to i+2
    // if i+2 ===n-1 and i=0 // ignore this case and move ahead

    let takeCompute = -Infinity;

    if(i === 0 && i+2 == n-1) {
        null;
    } else {
        takeCompute = arr[i] + getSumOfNonAdjacentElements(arr, i+2)
    }

    // move ahead

    const nonTakeCompute = getSumOfNonAdjacentElements(arr, i+1);
    // return recurively next element

    return Math.max(takeCompute, nonTakeCompute);

};

const houseRobberLastEx = (arr) => {
    let n = arr.length;
    return Math.max(getSumOfNonAdjacentElements(arr.slice(0, n-1), 0), getSumOfNonAdjacentElements(arr.slice(1, n), 0));
}
const ans = houseRobberLastEx(arr);
console.log(ans);