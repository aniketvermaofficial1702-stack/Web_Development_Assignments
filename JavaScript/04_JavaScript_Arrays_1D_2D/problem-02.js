var sales=[8500,12000,9800,15000,11000,7600,13500], total=0, highest=sales[0], day=1, above=0;
for(var i=0;i<sales.length;i++){ total+=sales[i]; if(sales[i]>highest){highest=sales[i];day=i+1;} if(sales[i]>10000) above++; console.log("Day "+(i+1)+": ₹"+sales[i]); }
console.log("Total: ₹"+total,"Average: ₹"+(total/sales.length).toFixed(2),"Highest: Day "+day+" (₹"+highest+")","Days above ₹10,000:",above);
