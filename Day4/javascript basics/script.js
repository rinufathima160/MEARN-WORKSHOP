console.log("Hello world")
document.write("Good morning all")
// variables
var fname="Rinu" //function scope or global scope 
console.log(fname)

var fname="annie"
console.log(fname)

// let
let age=22
console.log(age)
// let age=30 redeclaration is not allowed
// can reassign
// block scope
age=23
console.log(age)

const PI=3.14 //cannot reassign 
console.log(PI)

console.log(typeof(age))
console.log(typeof(PI))

const person = {
    name:"alice" ,
    age:20
}
console.log(person)
console.log(person.name)
person.name="bob"  //alowed :properties of object can be changed
console.log(person.name)

// hoisting
// var  - hoisted and initialized with undefined
console.log(x); //undefined 
var x=5

// console.log(y);
// let and const are hoisted but not initialized
let y=10


// Operators
let a=10 , b=3  //multiple declaration alllowed
console.log(a+b)
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

let c=5
console.log(++c); //pre increment operator
//c is now 6
console.log(c--) //6 post decremnet
console.log(c); //5

// Assignment operators

let d=10

console.log(d+=5);
console.log(d-=3);
console.log(d*=2);
console.log(d/=4);

// comparison operators

console.log(5=='5'); //check only value ,true
console.log(5==='5'); //strict equalto check value and type false
console.log(5!='6'); //true
console.log(5!=='5');

// logical operators

let isAdult = true 
let hasTicket = false
// AND - && OR -|| NOT !

console.log(isAdult && hasTicket); //false
console.log(isAdult || hasTicket); //true
console.log(!hasTicket); //true


//String operator

let greeting = "Hello " + "World"
console.log(greeting);

// Ternary or conditional opeerator
let studentAge = 20
let canVote = studentAge>=18 ? "Yes" : "No"
console.log(canVote);


// if 


// array

let arr1=[1,2,3]
console.log(arr1);

if (studentAge>=18) {
    console.log("You are an adult");
    
}
else{
    console.log("you are a minor");
    
}


const age1=3
if (age1>=10) {
    console.log("Yes");
}
else{
    console.log("No");
    
}

num=10
if (num>0) {
    console.log("Positive number");
}
else if(num<0){
    console.log("Negative");
    
}
else{
    console.log("Zero");
    
}

// Grade calculator

let score=85
let Grade;
if (score>=90) {
    Grade='A'
    
}
else if(score>=75){
    Grade='B'
    
}
else if (score>=50){
    Grade='C'

}
else{
    Grade='Fail'
}
console.log("Grade:"+Grade);

day=3
switch (day) {
    case 1:
        console.log("Monday");
        
        break;
    case 2:
        console.log("Tueday");
        
        break;
    case 3:
        console.log("Wednesday");
        
        break;
    case 4:
        console.log("Thursday");
        
        break;
    case 5:
        console.log("Friday");
        
        break;
    case 6:
        console.log("Saturday");
        
        break;
    case 7:
        console.log("Sunday");
        
        break;

    default:
        console.log("Invalid day");
        
        break;
}

// Loops

for (let count = 0; count <5; count++) {
    
    console.log(count);
    
}

let i=0
while (i<5) {
    console.log(i);
    i++
}

let s=0
do {
    console.log(s);
    s++
} while (s<5);

// for in loop
// loops over keys in object
const person1 = {name:"ALice",
    age:24
}
for(let key in person1){
    console.log(key + ":" + person1[key]);    
}
// loop overiterable objects like string and arrays
const colors = ['red','yellow','blue']
for (i=0;i<colors.length;i++) {
    console.log(colors[i]);
    
}

for(let color of colors){
    console.log(color);
    
}


// Functions
// function declaration
function sayHello(){
    console.log("Hello");
    
}
// function call
sayHello()

// function with parameters
function greet(name="user") {
    console.log("Hello" +" " +name);
    
}
greet('rinu')

function add(a,b) {
 return a+b    
}
console.log(add(3,10));
const sum=add(6,7)
console.log(sum);

// function expression

const multiply = function(x,y){
    console.log(x*y);     
}

multiply(4,6)

// arrow functions

const subtract = (a,b) =>{
    console.log(a-b);
    
}
subtract(5,2)


const square=a => a*a
console.log(square(5));

// function scope
function show() {
    let msg="Hello"  //block scope
    var msg1="Hello" //block scope
    const msg2="hello"
}



