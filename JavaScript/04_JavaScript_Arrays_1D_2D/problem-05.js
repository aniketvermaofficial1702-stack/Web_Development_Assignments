var values=[3,5,3,2,5,3,8,2], checked=[];
for(var i=0;i<values.length;i++){ var seen=false; for(var k=0;k<checked.length;k++) if(checked[k]===values[i]) seen=true; if(!seen){ var count=0; for(var j=0;j<values.length;j++) if(values[j]===values[i]) count++; console.log(values[i]+" occurs "+count+" times"); checked[checked.length]=values[i]; } }
