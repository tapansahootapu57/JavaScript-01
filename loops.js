//For loop
for (let i=1; i<=5; i++){
    console.log("Tapan Kumar", i);
}

//calculate the sum of first 5 natural numbers
let sum = 0;
for (let i=1; i<=5; i++){
    sum += i;
}
console.log("Sum of first 5 natural numbers:", sum);

//infinite loop
// for (let i=1; i>0; i++){
//     console.log("Tapan Kumar", i);
// }    

//while loop
let j=1;
while (j<=5){
    console.log("Tapan ", j);
    j++;
}

//do while loop
let k=1;
do{
    console.log("Kumar ", k);
    k++;
}while (k<=5);


//for of loop
let string = "Tapan Kumar";
let size=0
for (let i of string){
    console.log("i=", i);
    size++;
}
console.log("Size of string:", size);

//for in loop
let Student = { 
    name: "Tapan Kumar",
    age: 25,
    cgpa: 7.5
};
for (let key in Student){
    console.log(key, ":", Student[key]);
}

//print all even numbers from 1 to 100
for (let i=0;i<=100;i++){
    if(i%2==0){
        console.log(i)
    }
}

//guess the number game
let number = 7;
let guess;
do{
    guess = prompt("Guess the number between 1 to 10");
    if(guess < number){
        console.log("Too low! Try again.");
    }
    else if(guess > number){
        console.log("Too high! Try again.");
    }   
    else{
        console.log("Congratulations! You guessed the number.");
    }
}while(guess != number);
