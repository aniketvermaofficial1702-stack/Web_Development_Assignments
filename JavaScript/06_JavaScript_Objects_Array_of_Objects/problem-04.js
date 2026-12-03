var students=[{id:1,name:"Aarav",course:"JavaScript",marks:88},{id:2,name:"Riya",course:"HTML",marks:92},{id:3,name:"Kabir",course:"CSS",marks:76},{id:4,name:"Meera",course:"JavaScript",marks:81},{id:5,name:"Dev",course:"HTML",marks:69},{id:6,name:"Anaya",course:"CSS",marks:95},{id:7,name:"Ishaan",course:"JavaScript",marks:72},{id:8,name:"Tara",course:"Python",marks:85}];
function filterByCourse(list,course){ console.log("Course:",course); for(var i=0;i<list.length;i++) if(list[i].course===course) console.log(list[i]); }
function filterByMarks(list,cutoff){ console.log("Marks >= "+cutoff); for(var i=0;i<list.length;i++) if(list[i].marks>=cutoff) console.log(list[i]); }
filterByCourse(students,"JavaScript"); filterByMarks(students,75);
