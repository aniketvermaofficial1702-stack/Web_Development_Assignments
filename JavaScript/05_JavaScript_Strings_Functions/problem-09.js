function checkPassword(password){ var upper=false,lower=false,digit=false,special=false,missing=[];
for(var i=0;i<password.length;i++){ var c=password.charCodeAt(i); if(c>=65&&c<=90) upper=true; else if(c>=97&&c<=122) lower=true; else if(c>=48&&c<=57) digit=true; else special=true; }
if(password.length<8) missing.push("at least 8 characters"); if(!upper) missing.push("at least one uppercase letter"); if(!lower) missing.push("at least one lowercase letter"); if(!digit) missing.push("at least one digit"); if(!special) missing.push("at least one special character");
return {result:missing.length===0?"Strong":"Weak",missing:missing}; }
console.log(checkPassword("Hello123"));
