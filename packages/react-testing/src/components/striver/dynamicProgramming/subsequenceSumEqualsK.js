const arr = [3, 4, 5, 6, 7];

const sum = 7;

const isSubsequenceSumK = function(arr, index, k) {
    let n = arr.length;

    // base cases
    if(k === 0) return true;
    if(index >= n || k < 0) return false;

    // take the current index and reduce k
    const take = isSubsequenceSumK(arr, index+1, k-arr[index]);

    // not take the current index
    const notTake = isSubsequenceSumK(arr, index+1, k);

    return take || notTake;
}

const getSubsequncesWithSumK = function(arr, index, temp, k) {

    // base
    if(k === 0) {
        console.log(temp);
        return;
    }
    let n = arr.length;
    if(index >= n || k < 0) return;

    // take current element, push in temp, move forward
    temp.push(arr[index]);
    getSubsequncesWithSumK(arr, index+1, temp , k-arr[index]);
    temp.pop();

    // not take curr element and move forward
    getSubsequncesWithSumK(arr, index+1, temp, k);
}

getSubsequncesWithSumK(arr, 0, [], 7);
