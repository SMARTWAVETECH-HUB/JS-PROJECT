let score = prompt("Enter your score");
function checkResult(score) {
  if (score >100) {
    alert("invalid");

  } else if (score >= 80) {
    alert("Excellent");

  } else if (score >= 60) {
    alert("Good");

  } else if (score >= 40) {
    alert("pass");

  } else if (score>=0){
    alert("Fail");
  }
  else{
    alert("invalid");
  }
}
checkResult(score);
