function reverseText(text){ var result=""; for(var i=text.length-1;i>=0;i--) result+=text[i]; return result; }
var original="JavaScript"; console.log("Output:",reverseText(original)); console.log("Original:",original);
