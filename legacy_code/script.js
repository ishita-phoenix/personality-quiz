/*Add your JavaScript here*/

var northEastScore = 0; // Store the NorthEast Score
var southWestScore = 0; // Store the SouthWest Score

var questionCount = 0; // Store the number of answers clicked on

var result = document.getElementById("result");
var restart = document.getElementById("restart");

// // Store HTML elements using DOM
var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

var q4a1 = document.getElementById("q4a1");
var q4a2 = document.getElementById("q4a2");

var q5a1 = document.getElementById("q5a1");
var q5a2 = document.getElementById("q5a2");


q1a1.addEventListener("click", northEast);
q1a2.addEventListener("click", southWest);

q2a1.addEventListener("click", southWest);
q2a2.addEventListener("click", northEast);

q3a1.addEventListener("click", southWest);
q3a2.addEventListener("click", northEast);

q4a1.addEventListener("click", southWest);
q4a2.addEventListener("click", northEast);


function northEast(){
  northEastScore +=1;
  questionCount +=1;

  console.log("questionCount = " + questionCount + " northEastScore = " + northEastScore);

  if (questionCount==4){
  //console.log("The quiz is done!");
  //updateResult();
  q5a1.addEventListener("click", funcities);
  q5a2.addEventListener("click", funnature);
}
}


function southWest(){
  southWestScore +=1;
  questionCount +=1;

  console.log("questionCount = " + questionCount + " southWestScore = " + southWestScore);

  if (questionCount==4){
  //console.log("The quiz is done!");
  //updateResult();
  q5a1.addEventListener("click", funcities);
  q5a2.addEventListener("click", funnature);
}
}


function funcities(){
  questionCount +=1;
  console.log("questionCount = " + questionCount);
  if(northEastScore>=3){
    result.innerHTML = "You belong in the West!";
    console.log("You belong in the West!");
  } else if(questionCount == 5){
    updateResult();
  }
}

function funnature(){
  questionCount +=1;
  console.log("questionCount = " + questionCount);
  if(southWestScore>=3){
    result.innerHTML = "You belong in the South East!";
    console.log("You belong in the South East!");
  } else if(questionCount == 5){
    updateResult();
  }
} 

function updateResult(){
  if(northEastScore > southWestScore){
    result.innerHTML = "You belong in the North East!";
    console.log("You belong in the North East!");
  } else if(southWestScore > northEastScore){
    result.innerHTML = "You belong in the South West!";
    console.log("You belong in the South West!");
  } else if(northEastScore = southWestScore){
    result.innerHTML = "You belong in the Mid-West!";
    console.log("You belong in the Mid-West!");
  }
}

// Extension 3 - Disable buttons

q1a1.addEventListener("click", disableQ1);
q1a2.addEventListener("click", disableQ1);

q2a1.addEventListener("click", disableQ2);
q2a2.addEventListener("click", disableQ2);

q3a1.addEventListener("click", disableQ3);
q3a2.addEventListener("click", disableQ3);

q4a1.addEventListener("click", disableQ4);
q4a2.addEventListener("click", disableQ4);

q5a1.addEventListener("click", disableQ5);
q5a2.addEventListener("click", disableQ5);

function disableQ1() {
  q1a1.disabled = true; 
  q1a2.disabled = true; 
}

function disableQ2() {
  q2a1.disabled = true; 
  q2a2.disabled = true; 
}

function disableQ3() {
  q3a1.disabled = true; 
  q3a2.disabled = true; 
}

function disableQ4() {
  q4a1.disabled = true; 
  q4a2.disabled = true; 
}

function disableQ5() {
  q5a1.disabled = true; 
  q5a2.disabled = true; 
}

restart.addEventListener("click", funRestart);

function funRestart(){
  questionCount = 0;
  northEastScore = 0;
  southWestScore = 0;
  console.log("questionCount = " + questionCount + " northEastScore = " + northEastScore + " southWestScore = " + southWestScore);
  result.innerHTML = "Your result is...";
  q1a1.disabled = false; 
  q1a2.disabled = false; 
  q2a1.disabled = false; 
  q2a2.disabled = false;
  q3a1.disabled = false; 
  q3a2.disabled = false;
  q4a1.disabled = false; 
  q4a2.disabled = false;
  q5a1.disabled = false; 
  q5a2.disabled = false;
}