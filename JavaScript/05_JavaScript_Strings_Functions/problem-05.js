function isPalindrome(text){ var cleaned=""; for(var i=0;i<text.length;i++){ var code=text.charCodeAt(i), ch=text[i]; if(ch===" ") continue; if(code>=65&&code<=90) ch=String.fromCharCode(code+32); cleaned+=ch; }
var left=0,right=cleaned.length-1; while(left<right){ if(cleaned[left]!==cleaned[right]) return false; left++; right--; } return true; }
console.log("Output:",isPalindrome("Never odd or even"));
