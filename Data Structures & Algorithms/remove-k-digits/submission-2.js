class Solution {
    /**
     * @param {string} num
     * @return {string}
     */
    removeKdigits(num, k) {
        let res = [];

        for (let i = 0; i < num.length; i++) {
            while (k > 0 && res.length > 0 && num[i] - 0 < res[res.length - 1]) {
                res.pop();
                k--;
            }
            res.push(num[i] - 0);
        }
        while (k > 0) {
            res.pop();
            k--;
        }
        let i = 0;
        while (res[i] === 0) {
            i++;
        }
        res = res.slice(i);
        if (res.length === 0) return "0";
        return res.join("");
    }
}
