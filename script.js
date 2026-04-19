var oldWay = "Using var";
let name = "Clarissa"; 
const birthYear = 2006;

console.log("--- Variables ---");
console.log(oldWay, name, birthYear);

let age = 20;               
let message = "Hello IT!";  
let isStudent = true;       
let hobbies = ["Writing", "Coding"]; 
let studentInfo = { course: "IT", year: 2 }; 

console.log("--- Data Types ---");
console.log("Age is:", typeof age);
console.log("Message is:", typeof message);
console.log("isStudent is:", typeof isStudent);

let sum = 10 + 5;
let diff = 20 - 5;
let mult = 4 * 5;
let div = 100 / 10;

console.log("--- Arithmetic ---");
console.log("Sum:", sum, "Diff:", diff, "Mult:", mult, "Div:", div);

let isAdult = age >= 18; 
let canVote = isAdult && isStudent; 

console.log("--- Logical & Comparison ---");
console.log("Is Adult?", isAdult);
console.log("Can Vote and is Student?", canVote);

