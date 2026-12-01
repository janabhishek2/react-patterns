const heights = [30, 10 , 60, 10, 60, 50];

const computeMinEnergy = function(heights, i) {
    let n = heights.length;
    if(i >= n-1) return 0;

    let currEnergyLevel = heights[i];

    const step1Energy = i+1 < n ? Math.abs(heights[i+1] - currEnergyLevel): 0;
    const step2Energy = i+2 < n ? Math.abs(heights[i+2] - currEnergyLevel): 0;

    let totalEnergyBy1Step = step1Energy + computeMinEnergy(heights, i+1);
    let totalEnergyBy2Step = Infinity;
    if(i+2 <= n-1) totalEnergyBy2Step = step2Energy + computeMinEnergy(heights, i+2);
    
    return Math.min(totalEnergyBy1Step, totalEnergyBy2Step);
}


const ans = computeMinEnergy(heights, 0);
console.log(ans);
