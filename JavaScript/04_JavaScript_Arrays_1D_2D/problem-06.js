var values=[10,20,30,40,50], k=2, rotated=[], shift=k%values.length;
for(var i=0;i<values.length;i++){ var newIndex=(i+shift)%values.length; rotated[newIndex]=values[i]; }
console.log(rotated);
