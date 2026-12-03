var rows=3, seatsPerRow=4;
for(var r=1;r<=rows;r++){ var line="Row "+r+": "; for(var s=1;s<=seatsPerRow;s++) line+="Seat "+s+(s<seatsPerRow?", ":""); console.log(line); }
