let color=prompt("Enter Traffic Light color");
function trafficlight (color){
    if (color === "Red"){
        alert("stop")
    }
    else if (color === "yellow"){
        alert("Ready")
    }
    else if (color === "Green"){
        alert("Go")
    }
    else{
        alert("invalid color")
    }
}
trafficlight(color);