class Solution:
    def scoreOfString(self, s: str) -> int:
        sum =0
        prev = 0
        for i in range(len(s)):
            if prev !=0:
                sum+= abs(ord(s[i]) - prev)
            prev = ord(s[i])
            

        return sum