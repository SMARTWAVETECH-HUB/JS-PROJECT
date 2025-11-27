let num=Number(prompt("Enter number"))
function checkNumber(num){
    if (num % 2 == 0) {
        alert("This is an even number");
    }
    else{
        alert("This number is odd");
    }
}
checkNumber(num);