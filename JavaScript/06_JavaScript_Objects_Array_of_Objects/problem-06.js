var employees=[{employeeId:1,name:"Aarav",department:"Sales",salary:30000},{employeeId:2,name:"Riya",department:"IT",salary:45000},{employeeId:3,name:"Kabir",department:"Sales",salary:32000},{employeeId:4,name:"Meera",department:"HR",salary:35000},{employeeId:5,name:"Dev",department:"IT",salary:50000},{employeeId:6,name:"Anaya",department:"HR",salary:38000}];
function displayDepartment(list,department){ for(var i=0;i<list.length;i++) if(list[i].department===department) console.log(list[i]); }
function increaseSalary(list,department,percent){ for(var i=0;i<list.length;i++) if(list[i].department===department) list[i].salary+=list[i].salary*percent/100; }
displayDepartment(employees,"Sales"); increaseSalary(employees,"Sales",10); console.log("Updated employees:",employees);
