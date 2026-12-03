var start=4, end=16, count=0, evenList="";
for(var i=start;i<=end;i++){ if(i%2===0){ evenList+=i+" "; count++; } }
console.log("Even numbers:",evenList.trim()); console.log("Count:",count);
