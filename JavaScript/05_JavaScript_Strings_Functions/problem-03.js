function analyzeText(text){ var vowels=0, consonants=0, digits=0, spaces=0, special=0;
for(var i=0;i<text.length;i++){ var ch=text[i], code=text.charCodeAt(i), lower=ch;
if(code>=65 && code<=90) lower=String.fromCharCode(code+32);
if(lower==="a"||lower==="e"||lower==="i"||lower==="o"||lower==="u") vowels++;
else if((code>=65&&code<=90)||(code>=97&&code<=122)) consonants++;
else if(code>=48&&code<=57) digits++; else if(ch===" ") spaces++; else special++; }
return {vowels:vowels,consonants:consonants,digits:digits,spaces:spaces,specialCharacters:special}; }
console.log(analyzeText("Hello World 123!"));
