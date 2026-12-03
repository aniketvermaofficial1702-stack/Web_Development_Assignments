var weeklySaving=500, target=2200, balance=0, weeks=0;
while(balance<target){ balance+=weeklySaving; weeks++; console.log("Week "+weeks+": ₹"+balance); }
console.log("Weeks required:",weeks);
