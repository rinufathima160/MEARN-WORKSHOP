let arr1=[2,'english',6,false] //js array can hold multiple datatypes
console.log(arr1);

const nestedArray=[[1,2],[3,4]]
for (const i of nestedArray) {
    console.log(i);
}
console.log(nestedArray[0][1]);

let names = ["john" , "Doe" , "Allen"]
names[0]="John"
console.log(names);
console.log(names.length);

// empty array declaration
let newArr = []
let newArr1 = new Array()

// Array methods
// for each function call back function 
const fruits=["mango","strawberry","rambutan","kiwi","apple"]
fruits.forEach(fruit=>{
    console.log(fruit);
    
})

const numbers=[1,2,3,4,5]
numbers.forEach(num=>{
    console.log(num*2);
    
})