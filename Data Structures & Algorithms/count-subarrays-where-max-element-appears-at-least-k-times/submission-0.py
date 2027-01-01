class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        res =0
        max_count =0
        max_num = float('-inf')

        for i in range(len(nums)):
            if nums[i]>max_num:
                max_num = nums[i]
        i=0
        
        for j in range(len(nums)):
            if nums[j] == max_num:
                max_count+=1

            while max_count >= k:
            
                if nums[i] == max_num:
                    max_count-=1
                i+=1
            res+=i
        return res