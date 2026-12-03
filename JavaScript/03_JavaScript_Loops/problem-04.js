var choices=[1,2,3,4], index=0, choice;
do { choice=choices[index]; console.log("Menu: 1. Tea 2. Coffee 3. Snacks 4. Exit");
if(choice===1) console.log("Tea selected"); else if(choice===2) console.log("Coffee selected"); else if(choice===3) console.log("Snacks selected"); else if(choice===4) console.log("Thank you. Exiting kiosk."); else console.log("Invalid choice"); index++;
} while(choice!==4 && index<choices.length);
