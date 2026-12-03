var ids=[101,102,103,104], stock=[25,12,30,8], soldId=103, quantitySold=7, found=-1;
for(var i=0;i<ids.length;i++) if(ids[i]===soldId) found=i;
if(found===-1) console.log("Product ID not found"); else if(quantitySold>stock[found]) console.log("Insufficient stock. Inventory unchanged."); else { stock[found]-=quantitySold; console.log("Updated stock:",stock); }
