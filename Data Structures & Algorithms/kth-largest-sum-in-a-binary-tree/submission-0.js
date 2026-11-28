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
     * @param {number} k
     * @return {number}
     */
    kthLargestLevelSum(root, k) {
        let res = [];
        let queue = [root];
        while (queue.length > 0) {
            let size = queue.length;
            let sum = 0
            for (let i = 0; i < size; i++) {
                let node = queue.shift();
                sum+=node.val
                if(i === size-1){
                    res.push(sum)
                    sum=0
                }
                
                if(node.left) queue.push(node.left)
                if(node.right) queue.push(node.right)

            }
        }
        if(res.length<k) return -1
        res.sort((a,b)=>b-a)
        console.log(res)
        return res[k-1]
    }
}
