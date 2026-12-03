function formatPart(part){ part=part.trim(); if(part==="") return ""; return part.charAt(0).toUpperCase()+part.substring(1).toLowerCase(); }
function formatFullName(firstName,middleName,lastName){ var parts=[formatPart(firstName),formatPart(middleName),formatPart(lastName)], result=""; for(var i=0;i<parts.length;i++) if(parts[i]!=="") result+=(result?" ":"")+parts[i]; return result; }
console.log("Output:",formatFullName(" aNITA "," "," SHARMA "));
