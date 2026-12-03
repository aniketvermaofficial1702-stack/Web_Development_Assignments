var students=[{id:101,name:"Aarav",course:"CSE",marks:88},{id:102,name:"Riya",course:"AIML",marks:92},{id:103,name:"Kabir",course:"IT",marks:76},{id:104,name:"Meera",course:"CSE",marks:81},{id:105,name:"Dev",course:"AIML",marks:69},{id:106,name:"Anaya",course:"IT",marks:95}];
function searchById(list,id){ for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null; }
function searchByName(list,name){ for(var i=0;i<list.length;i++) if(list[i].name.toLowerCase()===name.toLowerCase()) return list[i]; return null; }
console.log(searchById(students,103)||"Student not found"); console.log(searchByName(students,"Riya")||"Student not found"); console.log(searchById(students,999)||"Student not found");
