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
}