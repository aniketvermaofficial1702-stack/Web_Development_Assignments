var values=[4,7,4,2,7,9,2,5], unique=[];
for(var i=0;i<values.length;i++){ var found=false; for(var j=0;j<unique.length;j++) if(values[i]===unique[j]) found=true; if(!found) unique[unique.length]=values[i]; }
console.log(unique);
