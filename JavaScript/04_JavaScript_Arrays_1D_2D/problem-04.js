var values=[12,45,23,45,9,31,45,23], largest=-Infinity, second=-Infinity;
for(var i=0;i<values.length;i++){ if(values[i]>largest){second=largest;largest=values[i];} else if(values[i]<largest && values[i]>second) second=values[i]; }
if(second===-Infinity) console.log("No second distinct largest number"); else console.log("Second largest distinct number:",second);
