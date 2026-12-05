const numWaysToClimbStairs = function(n) {

        // base case

        // if n == 1 // op = 1
        // if n == 2 // op = 2 (1,1 | 2);

        if(n<=2) return n;

        let totalWaysByClimbing1 = numWaysToClimbStairs(n-1);
        let totalWaysByClimbing2 = numWaysToClimbStairs(n-2);

        return totalWaysByClimbing1 + totalWaysByClimbing2

};

const ans = numWaysToClimbStairs(3);

console.log(ans);
