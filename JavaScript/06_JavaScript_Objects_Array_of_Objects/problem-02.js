var students=[{id:1,name:"Aarav",marks:95},{id:2,name:"Riya",marks:82},{id:3,name:"Kabir",marks:68},{id:4,name:"Meera",marks:54},{id:5,name:"Dev",marks:39},{id:6,name:"Anaya",marks:75}];
function assignGrades(list){ for(var i=0;i<list.length;i++){ var m=list[i].marks; list[i].grade=m>=90&&m<=100?"A":m>=75?"B":m>=60?"C":m>=40?"D":"F"; console.log(list[i]); } }
assignGrades(students);
