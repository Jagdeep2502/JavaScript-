/*
 Type Corecion ->is the automatic (implicit) conversion of a value from one data type to
  another during an operation or comparison. It differs from type conversion in general,
 which can be either implicit (coercion) or explicit (manual casting using functions 
 like Number(),String(), or Boolean()).


 Implicit - 


 // var c = a*b
// console.log(c)
// console.log(typeof(c))      //Number
// var c = a/b
// console.log(c)
// console.log(typeof(c))       //Number
// var c = a%b
// console.log(c)
// console.log(typeof(c))       //Number
// var c = a-b
// console.log(c)
// console.log(typeof(c))       //Number 


 Explicit -
var a = '20'
var b = 5
var c = a+b 
console.log(c)
console.log(typeof(c))      //String

var a1 = Number(a)         //Explicit conversion
var b1 = b     
console.log(a1+b1)                     
console.log(typeof(a1+b1))       //Number



var a =  10
var b = '10'    //Single equal to is used to assign the value.
console.log(a==b)   //True
// In Double equal to is Loosely Coupled , it  check the value of a & b, but not the type, 
// that's why it give the true output.
console.log(a===b)  //False
// In strictly equal to, it check the value as well as the type, 
// that's why it give the false output.

console.log(a != b)  // False
// Because Loosely Coupled, it check the value not the type

console.log(a !== b)  // True

console.log(null == undefined)  //True   (Because of Loosely coupled)
// Both null and undefined represent the absence of a value 
// (undefined usually means "not assigned yet," while null means "intentionally empty").

console.log(null === undefined)  //False 

// && (AND) -> give true when both are true 
// || (OR) -> give true when any one is true 

 */



//Conditions

// var Maths = Number(prompt("Enter your maths marks"))
// var Phy = Number(prompt("Enter your Physics marks"))
// var Chem = Number(prompt("Enter your Chemistry marks"))

// var marks = (Maths + Phy + Chem )/3

// if(marks > 85) console.log("Pass")
// else console.log("Fail")


// do{
//     var password = prompt("enter your password")
// }while(password != '123')

// console.log("Welcome!")

// Best Practice
// - const — Use when reassignment is not required.
// - let — Use when reassignment is required.
// - var — Avoid in modern JavaScript.
// Interview Answer: We prefer let over var because it provides block scope,
// prevents redeclaration in the same scope, and avoids unexpected behaviour caused 
// by accessing variables before initialization. This makes code more predictable and
//  easier to maintain.

