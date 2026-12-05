const taskDayMatrix = [
    [10, 50, 1],
    [5, 100, 11],
    [110, 3, 1]
];

let days = taskDayMatrix.length;
let tasks = 3;

let dp = new Map();
let called = 0;
function getMaxValueOfTasks(taskDayMatrix, day, index) {

    // check if combination of day, index exists in dp ?
    let mapIndexToFind = [day, index].join(",");
    if(dp.has(mapIndexToFind)) return dp.get(mapIndexToFind);

    called++;
    // base case
    // getMax value from day 0
    if(day === 0) {
        let maxi = -1;
        for(let i = 0; i < 3; i++) {
            if(i != index) {
                maxi = Math.max(maxi, taskDayMatrix[0][i]);
            } 
        }
        dp.set(mapIndexToFind, maxi);
        return maxi;
    }

    // From n : get max in terms of n-1
    let maxi = -1;
    for(let i=0; i<3; i++ ){
        if(i != index) {
            let points = taskDayMatrix[day][i] + getMaxValueOfTasks(taskDayMatrix, day-1, i);
            maxi = Math.max(maxi, points);
        }
    }
    dp.set(mapIndexToFind, maxi);
    return maxi;
};

const ans = getMaxValueOfTasks(taskDayMatrix, days-1, 3);
console.log(ans, called);
