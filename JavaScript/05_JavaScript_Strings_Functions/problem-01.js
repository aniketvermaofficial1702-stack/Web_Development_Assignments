function convertToUpperCase(text){ var result=""; for(var i=0;i<text.length;i++){ var code=text.charCodeAt(i); if(code>=97 && code<=122) result+=String.fromCharCode(code-32); else result+=text[i]; } return result; }
var input="Hello World 2026!"; console.log("Output:",convertToUpperCase(input));
