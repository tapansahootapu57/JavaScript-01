// Arithmetic Operators
let a = 10;
let b = 5;

console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus
console.log("a ** b =", a ** b); // Exponentiation

//Unary Operators
let c = 10;
console.log("c =", c);
console.log("++c =", ++c);


//Assignment Operators
let d = 10;
d += 5; // d = d + 5
console.log("d after d += 5:", d);


// Comparison Operators
let e = 10;
let f = 5;
console.log("e == f:", e == f); // Equal to
console.log("e != f:", e != f); // Not equal to
console.log("e === f:", e === f); // Strict equal to
console.log("e !== f:", e !== f); //  Strict not equal to
console.log("e > f:", e > f); // Greater than
console.log("e < f:", e < f);   // Less than
console.log("e >= f:", e >= f); // Greater than or equal to
console.log("e <= f:", e <= f); // Less than or equal to 


// Logical Operators
let g = true;
let h = false;
console.log("g && h:", g && h); // Logical AND
console.log("g || h:", g || h); // Logical OR
console.log("!g:", !g); // Logical NOT


// Ternary Operator
let age = 10;
let eligibility = (age >= 18) ? "You are eligible to vote." : "You are not eligible to vote.";
console.log(eligibility);
