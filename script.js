let fullName = prompt("Enter Your Full Name: ");
let fatherName = prompt("Enter Your father Name: ");
let className = prompt ("Enter Your Class: ");


let totalMarks = Number(prompt("Please! Enter your total Marks"));
let obtainedMarks = Number(prompt("Please! Enter your Obtained Marks")); 

let  percentage = obtainedMarks / totalMarks * 100
alert("Your Percentage is " + percentage + "%");

if(percentage >= 90){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and " + "Your Grade is  A+1");
}else if(percentage >= 80){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and "  + "Your Grade is  A+");
}else if(percentage >= 70){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and " + "Your Grade is  A");
}else if(percentage >= 60){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and " + "Your Grade is  B"); 
}else if(percentage >= 50){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and " + "Your Grade is  C");
}else if(percentage >= 40){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and "  + "Your Grade is  D");
}else if(percentage >= 33){
    alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n " + "Your Percentage is " + percentage + "%" + "\n and "  + "Your Grade is  E");
}else{
    alert("You are failed")
}
