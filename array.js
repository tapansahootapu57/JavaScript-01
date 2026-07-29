//creation of array
let arr = [1,2,3,4,5];
console.log("Array:", arr);

//accessing array elements
console.log("First element:", arr[0]);
console.log("Second element:", arr[1]);
console.log("Third element:", arr[2]);
console.log("Fourth element:", arr[3]);
console.log("Fifth element:", arr[4]);  

//modifying array elements
arr[0] = 10;
arr[1] = 20;

//length of array
console.log("Length of array:", arr.length);

//array indices
for (let i=0; i<arr.length; i++){
    console.log("Element at index", i, ":", arr[i]);
}

//looping over array using for of loop
for (let element of arr){
    console.log("Element:", element);
}

//looping over array using for in loop
for (let index in arr){
    console.log("Index:", index, "Element:", arr[index]);
}


//array methods
//push method
arr.push(6);
console.log("Array after push:", arr);

//pop method
arr.pop();
console.log("Array after pop:", arr);

//shift method
arr.shift();
console.log("Array after shift:", arr);

//unshift method
arr.unshift(0);
console.log("Array after unshift:", arr);   

//toString method
console.log("Array as string:", arr.toString());


//concat method
let arr2 = [7,8,9];
let arr3 = arr.concat(arr2);
console.log("Concatenated array:", arr3);


//slice method
let arr4 = arr3.slice(2,5); 
console.log("Sliced array:", arr4);

//splice method
arr3.splice(2, 2, 10, 11);
console.log("Array after splice:", arr3);   

