function extractEmailDetails(email){ var at=email.indexOf("@"); return {username:email.substring(0,at),domain:email.substring(at+1)}; }
console.log(extractEmailDetails("student@example.com"));
