var marks=[78,85,92,67,88,74,95,81,69,90], total=0, highest=marks[0], lowest=marks[0];
for(var i=0;i<marks.length;i++){ total+=marks[i]; if(marks[i]>highest) highest=marks[i]; if(marks[i]<lowest) lowest=marks[i]; }
var average=total/marks.length, above=0; for(var j=0;j<marks.length;j++) if(marks[j]>average) above++;
console.log("Total:",total,"Average:",average,"Highest:",highest,"Lowest:",lowest,"Above average:",above);
