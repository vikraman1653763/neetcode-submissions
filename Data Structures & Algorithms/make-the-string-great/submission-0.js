class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    makeGood(s) {
        let res=[]
        for(let ch of s){
            if(res.length>0 && res[res.length-1].toLowerCase() === ch.toLowerCase()){
                res.pop()
            }else{
                res.push(ch)
            }
        }
        return res.join('')
    }
}
