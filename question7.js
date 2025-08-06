
let language = prompt("Enter Your Language");
if (language=== "Chichewa") {
    console.log("Mulibwanji?");

} else if (language === "Yao") {
    console.log("Muli Uli?");

} else if (language === "Tumbuka") {
    console.log("Muli Wuli?");

} else if(language==="English"){
    console.log("How are you?");
}else{
    console.log("English")
}

let Thelanguage = prompt("Enter Your Language");
switch (Thelanguage) {
    case "Chichewa":
        console.log("Muli bwanji?");
        break;
    case "Tumbuka":
        console.log("Muli wuli?");
        break;
    case "Yao":
        console.log("Muli uli?");
        break;
  case "English":
        console.log("How are you?");
        break;

        default:
            console.log("English")
}