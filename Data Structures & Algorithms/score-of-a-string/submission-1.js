class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        let sum =0

        let prev =0

        for (let ch of s){
            if(prev !=0){
            sum+=Math.abs(ch.charCodeAt(0) - prev)
            }
            prev =ch.charCodeAt(0)
        }
        return sum
    }

}
