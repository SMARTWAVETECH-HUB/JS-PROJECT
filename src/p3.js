let amount=Number(prompt("Enter amount"));
const balance=5000;
function withdraw(amount){
    if(amount > balance){
        alert("insufficient fund")
    }
    else{
        alert("Take your cash")
    }
}
withdraw (amount);