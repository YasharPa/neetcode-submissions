class Solution {
    /**
     * @param {number[][]} costs
     * @return {number}
     */
    twoCitySchedCost(costs) {

        let cityBCounter = 0;
        let sum = 0;
        let list = new Array()
    
        for(let i = 0; i < costs.length; i++){
            list.push([costs[i][0] - costs[i][1], costs[i]]);
        }
        list = list.sort((a, b) => b[0] - a[0]);
        for(let i = 0; i < costs.length; i++){
            if(list[i][0] > 0 && cityBCounter < (costs.length / 2)){
                sum += list[i][1][1];
                cityBCounter++;
            }else{
                sum += list[i][1][0];

            }
        }
        return sum;
    }
}
