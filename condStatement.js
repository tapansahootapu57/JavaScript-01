//Conditional Statement
//If - Else statement
let mode = "dark";
let color;
if (mode === "dark") {
  color = "black";
}else {
  color = "white";
}
console.log("Color:", color);

//voting eligibility
let age1  = 11;
if (age1 >= 18) {
    console.log("You are eligible to vote.");
}
else {
    console.log("You are not eligible to vote.");
}

//else if statement
age2 = 20;
if (age2 < 13) {
    console.log("You are a child.");
}else if (age2 >= 13 && age2 < 20) {
    console.log("You are a teenager.");
}else {
    console.log("You are an adult.");
}
