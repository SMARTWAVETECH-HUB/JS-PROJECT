let username=prompt("Enter your username");
let password=prompt("Enter your password");

function login(){
    if (username == "admin"&& password=="1234"){
        alert("login successfully")
    }else{
        alert("wrong username or password")
    }

}
login();