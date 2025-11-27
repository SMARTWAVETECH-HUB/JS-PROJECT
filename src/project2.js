let score = prompt("Enter your score");
function checkGrade(score){
    if (score >=70 && score<= 100){
        alert("you got an A")

    }
    else if(score>=60 && score <=69){
        alert("you got a B")

    }
    else if (score>=50 && score <=59){
        alert("you got a C")

    }
    else if(score>=45 && score <=49){
        alert("you got a D")
    }
    else{
        alert("you got an F")
    }
}
checkGrade(score);