let age=prompt("Enter age");
function calculateFare(age){
    if (age>=18){
        alert("Your fare is N300")
    }
    else if(age>=12){
        alert("Your fare is N200")
    }
    else{
        alert("Your fare is N100")
    }
}
calculateFare(age);