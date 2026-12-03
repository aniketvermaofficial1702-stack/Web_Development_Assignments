function convertToLowerCase(text){ var result=""; for(var i=0;i<text.length;i++){ var code=text.charCodeAt(i); if(code>=65 && code<=90) result+=String.fromCharCode(code+32); else result+=text[i]; } return result; }
console.log("Output:",convertToLowerCase("WELCOME To JavaScript 101"));
