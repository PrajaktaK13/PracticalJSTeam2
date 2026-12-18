const employees = {
    emp1: { name: "Amit", email: "amit@gmail.com" },
    emp2: { name: "Priya", email: "priya@gmail.com" },
    emp3: { name: "Rahul", email: "amit@gmail.com" },
    emp4: { name: "Sneha", email: "sneha@gmail.com" },
    emp5: { name: "Karan", email: "priya@gmail.com" }
};

let keys= Object.keys(employees);
let emails=[];
let count;
for(let i=0; i<keys.length; i++){
  let email1= employees[keys[i]].email;
  if(!emails.include[email1]){
    count=1;
    for(let j=i+1; j<keys.length; j++){
      email2=employees[keys[j]].email;
      if(email1===email2){
        count++;
      }
    }
    emails.push(email1);
    console.log(email1,":",count);
  }
}