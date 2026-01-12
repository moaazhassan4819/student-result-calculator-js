// let fullName = prompt("Enter Your Full Name: ");
// let fatherName = prompt("Enter Your father Name: ");
// let className = prompt ("Enter Your Class: ");


// let totalMarks = Number(prompt("Please! Enter your total Marks"));
// let obtainedMarks = Number(prompt("Please! Enter your Obtained Marks")); 

<<<<<<< HEAD
// let  percentage = obtainedMarks / totalMarks * 100
// alert("Your percentage is " + percentage);

// if(percentage >= 90){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  A+1");
// }else if(percentage >= 80){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  A+");
// }else if(percentage >= 70){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  A");
// }else if(percentage >= 60){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  B"); 
// }else if(percentage >= 50){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " +  fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  C");
// }else if(percentage >= 40){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  D");
// }else if(percentage >= 33){
//     alert("Your Name is " + fullName  + "\n " + "Your Father name is " + fatherName +  "\n " + "Class " + className + "\n And "  + "Your Grade is  E");
// }else{
//     alert("You are failed")
// }

function percentageCalculator(){
    let userName = (document.getElementById("userName").value).toUpperCase();
    let totalMarks = Number(document.getElementById("totalMarks").value);
    let obtainedMarks = Number(document.getElementById("obtainedMarks").value);
    let percentage = Math.round((obtainedMarks/totalMarks)*100)
    document.querySelector(".box2").classList.add("active");
    let result = "".toUpperCase();

    if(percentage >= 90){
       result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade A+1</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else if(percentage >= 80){
         result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade A+</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else if(percentage >= 70){
         result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade A</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else if(percentage >= 60){
         result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade B</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else if(percentage >= 50){
         result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade C</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else if(percentage >= 40){
          result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade E</h3> </div>
       <span class="animate-result">Congratulations! You have passed</span>`;
    }else{
         result = `<div class ="small-box"> <h2 class="percentage">${percentage}% </h2> <h3>Grade F</h3> </div>
       <span class="animate-result-fail">Sorry! You have Failed</span>`;
    }

    document.getElementById("result").innerHTML = `<h1>Name: ${userName}</h1>
    <p>You have obtained ${obtainedMarks} marks out of ${totalMarks}. ${result}`
=======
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
>>>>>>> 4f80308fa093539d09d3a5f13e3067d2ed6a501f
}
