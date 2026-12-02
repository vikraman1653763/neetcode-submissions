class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    makeGood(s) {
        let res=[]
        for(let ch of s){
            if(res.length>0 && (res[res.length-1] === ch.toLowerCase() && res[res.length-1].toUpperCase() === ch ) ){
                res.pop()
            }else{
                res.push(ch)
            }
        }
        return res.join('')
    }
}
