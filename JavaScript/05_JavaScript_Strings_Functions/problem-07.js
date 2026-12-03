function replaceWord(sentence,oldWord,newWord){ var escaped=oldWord.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); var pattern=new RegExp("\\b"+escaped+"\\b","g"); return sentence.replace(pattern,newWord); }
console.log("Output:",replaceWord("JavaScript is useful. I use JavaScript daily.","JavaScript","Python"));
