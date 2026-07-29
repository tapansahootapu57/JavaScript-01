//function called
function myFunction() {
    console.log("Hello World");
    console.log("Tapan Kumar");
    console.log("I am a student of B.Tech CSE");    
}
myFunction();

//function with parameters
function addNumbers(a, b) {
    let sum = a + b;
    console.log("Sum of", a, "and", b, "is:", sum);
}
addNumbers(5, 10);

//function with return value
function multiplyNumbers(a, b) {
    return a * b;
}
let result = multiplyNumbers(5, 10);
console.log("Multiplication of 5 and 10 is:", result);


//arrow function
const divideNumbers = (a, b) => {
    return a / b;
}
let result2 = divideNumbers(10, 5);
console.log("Division of 10 and 5 is:", result2);


//count the number of vowels in a string
function countVowels(str){
    let count = 0;
    for (let i=0; i<str.length; i++){
        if (str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u' ||
            str[i] == 'A' || str[i] == 'E' || str[i] == 'I' || str[i] == 'O' || str[i] == 'U'){
            count++;
            
        }
    }
    return count;
}
count = countVowels("Tapan Kumar");
console.log("Number of vowels in Tapan Kumar is:", count);


//forEach function
let arr7 = [1, 2, 3, 4, 5];
arr7.forEach(function(element){
    console.log(element);
});

//map function
let arr8 = [1, 2, 3, 4, 5];
let arr9 = arr8.map(function(element){
    return element * 2;
});
console.log("Array after multiplying by 2:", arr9);


//filter function
let arr10 = [1, 2, 3, 4, 5];
let arr11 = arr10.filter(function(element){
    return element % 2 == 0;
});
console.log("Even numbers in the array:", arr11);

//reduce function
let arr12 = [1, 2, 3, 4, 5];
let sum2 = arr12.reduce(function(acc, curr){
    return acc + curr;
});
console.log("Sum of all elements in the array:", sum2); 

//product of n elements in an array
let arr13 = [1, 2, 3, 4, 5];
let product = arr13.reduce(function(acc, curr){
    return acc * curr;
});
console.log("Product of all elements in the array:", product);  
