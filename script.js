let button = document.getElementById("submitButton");
let results = document.getElementById("displayMessages");

button.addEventListener("click", function(){
  checkAnswers();
});

function checkAnswers(){
  let score = 0;

  let ans1 = document.querySelector('input[name="question1"]:checked').value;

  if(ans1 === "True"){
    score ++;}

  let ans2 = document.querySelector('input[name="question2"]:checked').value;

  if(ans2 === "False"){
    score++;
  }

  let ans3 = document.querySelector('input[name="question3"]:checked').value;

  if(ans3 === "Yasmin"){
    score++;
  }

  let ans4 = document.querySelector('input[name="question4"]:checked').value;;

  if(ans4 === "MGA Entertainment"){
    score++;
  }

  let ans5 = document.getElementById("bratzColor").value;
  if(ans5 >= "#8db600" ){
    score++;
  }

  let ans6 = document.getElementById("writtenAnswer").value.trim();

  if(ans6 === "sasha"){
    score++;
  }

  let ans7 = document.getElementById("mathAnswer").value.trim();
  if(Number(ans7) === 15){
    score++;
  }

results.innerHTML = "<h2>your bratz quiz results</h2>"+ " "
"<img src=">"
 + "<h4>you scored" + " " + score + " " 
 +"out of 7 </h4>" + 
 "<button id='tryAgainButton'>Try Again</button";
  
  if (score === 7){
    results.innerHTML+= "<p> You're a true bratz expert!</p>";
  } else if (score >= 5){
    results.innerHTML+= "<p> You're definitely a Bratz fan!</p>";
  }else if (score >= 3){
    results.innerHTML+= "<p> You're learning your bratz history!</p>";
  } else {
    results.innerHTML+= "<p> Time for a Bratz marathon!</p>";
  }

  let tryAgainButton = document.getElementById("tryAgainButton");

  tryAgainButton.addEventListener("click", function(){
    location.reload();
  });
 console.log(ans1,ans2,ans3,ans4,ans5,ans6,ans7);
  console.log(score);
  
};