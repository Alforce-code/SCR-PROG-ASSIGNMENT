
let colors = ["red","yellow","green"]; 
for(let color in colors){

if (color=== "red") {
    console.log("Stop!");
} else if (color === "green") {
    console.log("Go!");
} else if (color === "yellow") {
    console.log("Get Ready to Go!");
} else {
    console.log("Not In Use");
}
}
let color;
switch (color) {
    case "red":
        console.log("Stop!");
        break;
    case "":
        console.log("green");
        break;
    case "yellow":
        console.log("Get Ready to Go!");
        break;
    default:
        console.log("Not In Use!");
}