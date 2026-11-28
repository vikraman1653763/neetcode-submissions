# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def kthLargestLevelSum(self, root: Optional[TreeNode], k: int) -> int:
        q= [root]
        sums=[]

        while q:
            lv_sum=0
            next_lv=[]
            for node in q:
                lv_sum +=node.val
                if node.left:
                    next_lv.append(node.left)
                if node.right:
                    next_lv.append(node.right)
            sums.append(lv_sum)
            q=next_lv
        sums.sort(reverse=True)   
        return sums[k-1] if len(sums) >=k else -1