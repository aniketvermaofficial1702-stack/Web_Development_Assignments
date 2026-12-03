var employees=[{id:1,name:"Aarav",department:"IT",salary:45000},{id:2,name:"Riya",department:"HR",salary:52000},{id:3,name:"Kabir",department:"Sales",salary:38000},{id:4,name:"Meera",department:"IT",salary:65000},{id:5,name:"Dev",department:"Sales",salary:42000},{id:6,name:"Anaya",department:"HR",salary:58000}];
function searchEmployee(list,id){ for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null; }
function highestPaid(list){ if(list.length===0) return null; var highest=list[0]; for(var i=1;i<list.length;i++) if(list[i].salary>highest.salary) highest=list[i]; return highest; }
console.log(searchEmployee(employees,3)||"Employee not found"); console.log(searchEmployee(employees,99)||"Employee not found"); console.log("Highest salary:",highestPaid(employees));
