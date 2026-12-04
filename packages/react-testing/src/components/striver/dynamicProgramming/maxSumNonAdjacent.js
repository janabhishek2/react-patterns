const arr = [1, 2, 4, 5];

const solutionMap = new Map();

function getMaxSumOfNonAdjacentElements(arr, i) {
    let n = arr.length;
    
    if(i >= n) return 0;

    if(solutionMap.has(i)) return solutionMap.get(i);

    const pickCurrentElementSum = arr[i] + getMaxSumOfNonAdjacentElements(arr, i + 2);
    const notPickCurrentElement = getMaxSumOfNonAdjacentElements(arr, i+1);

    let ans = Math.max(pickCurrentElementSum, notPickCurrentElement);
    solutionMap.set(i, ans);
    return ans;
};

const ans = getMaxSumOfNonAdjacentElements(arr, 0, 0);
console.log(ans);