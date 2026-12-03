function analyzeSentence(sentence){ var words=sentence.trim().split(/\s+/), longest=""; if(sentence.trim()==="") return {wordCount:0,longestWord:""}; for(var i=0;i<words.length;i++) if(words[i].length>longest.length) longest=words[i]; return {wordCount:words.length,longestWord:longest}; }
console.log(analyzeSentence(" Learning JavaScript functions is interesting "));
