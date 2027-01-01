class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    countSubarrays(nums, k) {
        let res =0
        let max_count =0
        let max_num = -Infinity

        for(let num of nums){
            if (num>max_num){
                max_num=num
            }
        }
        let i=0
        for(let j=0;j<nums.length;j++){
            if(nums[j] === max_num){
                max_count++
            }
            while( max_count >=k){
                if(nums[i] === max_num){
                    max_count--
                }
                i++
            }
            res+=i
        }
        return res
    }
}
