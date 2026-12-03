var students=[{id:101,name:"Aarav",course:"CSE",marks:82},{id:102,name:"Riya",course:"AIML",marks:91}];
function addStudent(list,student){ for(var i=0;i<list.length;i++) if(list[i].id===student.id){console.log("Duplicate ID");return;} list.push(student); console.log("Student added"); }
function displayStudents(list){ if(list.length===0) console.log("No students"); for(var i=0;i<list.length;i++) console.log(list[i]); }
function searchStudent(list,id){ for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null; }
function filterMarks(list,cutoff){ for(var i=0;i<list.length;i++) if(list[i].marks>=cutoff) console.log(list[i]); }
function updateMarks(list,id,marks){ var s=searchStudent(list,id); if(s) s.marks=marks; else console.log("Student not found"); }
var menuChoices=[1,2,3,4,5,6], index=0;
while(index<menuChoices.length){ var choice=menuChoices[index++]; console.log("Menu choice:",choice);
if(choice===1) addStudent(students,{id:103,name:"Kabir",course:"IT",marks:77});
else if(choice===2) displayStudents(students);
else if(choice===3) console.log(searchStudent(students,102)||"Student not found");
else if(choice===4) filterMarks(students,80);
else if(choice===5) updateMarks(students,103,89);
else if(choice===6){ console.log("Exiting"); break; } }
console.log("Final records:",students);
