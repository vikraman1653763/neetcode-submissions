/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} targetSum
     * @return {boolean}
     */
    hasPathSum(root, targetSum) {
        let isTrue = false
        const bfs =(node,sum)=>{
            if(!node)return 
            sum+=node.val
            if(!node.left && !node.right){

            if(sum===targetSum){
                isTrue = true
            }
                return 
            }
            if(node.left) bfs(node.left,sum)
            if(node.right) bfs(node.right,sum)
        }
        bfs(root,0)
        return isTrue

    }
}
