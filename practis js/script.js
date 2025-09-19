// Console
// console.log('Hi');
// console.error('hi');
// console.warn('hello');
// console.table({
//     firstName: 'Subhan',
//     secondName: 'Ali Tahir'
// })
// Variables
// Variables data containers.
// Type of data store
/*
1- Number
2- String
3- Bolean
4- undefined
5- null
6- Bigint
7- symbol
9- NaN
*/
// const firstName = 'Subhan';
// console.log(firstName,typeof firstName);
// const num = 0;
// console.log(num,typeof num);
// let num2;
// console.log(num2,typeof num2);
// let num3 = 2*'string';
// console.log(num3,typeof num3);
// const isDriver = true;
// console.log(isDriver,typeof isDriver);
// Objects / Primitives
// basic operators
// Arthimatic operators
// *,/,+,-, %
// console.log(2*2);
// console.log(2/2);
// console.log(2+2);
// console.log(2-2);
// console.log(10%2);
// Relational Operators
// >, > , <= , >=
// console.log(2<1);
// console.log(3>2);
// console.log(1<=2);
// console.log(2>=4);
// Logical Operators
// &&, ||, !
// let isDriverLicense = true;
// let age = 16;
// if(age>=18||!isDriverLicense){
//     console.log('You can drive');
// }
// else{
//     console.log('You cannot drive.');
// }
// Assignment Operator
// JavaScript = operator assigment oeprator
// let age2 = 19;
// age2 = 20;
// console.log(age2);
// let a=4;
// console.log(a/,*,-,+,%=4);
// or
// console.log(a=a+4,a=a-4,..)
// Increment and decrement operator
// let b=5;
// b++,--; or b=b+1,b-1;
// console.log(b);
// equality operator
// Losely , Hard/Strict
// == Losely operator , === strict
// const userValue = prompt("Enter a number");
// console.log(userValue,typeof userValue);
// if(userValue===2){
//     console.log('You entered a number');
// }
// else{
//     console.log('YOu entered a string.');
    
// }
// IF else
// falsy values
// condition true // false
// undefined, null, false, NaN
// let driversLicense=2*'skfdkjla';
// if(driversLicense){
//     console.log('YOu can drive now');
// }
// else{
//     console.log('you cannot drive now.');
    
// }
// Ternary Operator
// IF else 
// let user = 19;
// const isDriverLicense2= user>=18?'You can drive':'You cannot drive';
// console.log(isDriverLicense2);
// Switch statement
// const userDay = prompt('Enter the current day of the week');
// switch(userDay){
//     case 'monday':
//         console.log('Take Tea');
//         break;
//     case 'tuesday':
//         console.log('take breakfast');
//         break;
//     case 'wednesday':
//         console.log('Take a bath');
//         break;
//     case 'friday':
//         console.log('Offer Namaz');
//         break;
//     case 'saturday':
//     case 'sunday':
//         console.log('Enjoy');
//         break;
// }
// Functions
// 1- Function Declaration
// Function Defination
// Arrow Function
// logger()
// function logger(){
//     console.log('This is a function.');
// }
// const logger2= function (){
//     console.log('This is second function.');   
// }
// logger2()
// const logger3 = ()=>{
//     console.log('This is third function.');
// }
// logger3()
// Function defination and arrow function after initalize.
// function sliceMaker (fruit){
//     const fruitCutter = fruit*4;
//     console.log(`You have given ${fruit} fruits and there are ${fruitCutter} slices of ${fruit} fruit.`);
// }
// sliceMaker(3);
// // Function inside funciton
// function retirementChecker (age){
//     return 60-age;
// }
// function ageCalculator (birthYear){
//     const age = 2025-birthYear;
//     const retirement = retirementChecker(age);
//     console.log(`Your birthYear is ${birthYear} and you are ${age}-years old and you have ${retirement}-years for getting retirement.`);
// }
// ageCalculator(2005);
// function juiceMaker(fruit){
// console.log(`This is juice of ${fruit} fruits`);
// }
// juiceMaker(5);
// Data Structures
// Arrays
// const arrName = ['subhan',null,23,undefined,['subhan'],{
//     firstName: 'Subhan ALi',
// }];
// // 0,1,2,3,4,5...
// //Methods
// // Access
// console.log(arrName[0]);
// // Add
// // push() end
// // unshift() start
// arrName.unshift('Student');
// console.log(arrName.unshift(['subhan','ali','tahir']));
// console.log(arrName[0][0]);;
// arrName.push('value');
// console.log(arrName[arrName.length-2]);
// // Remove
// // shift()
// // pop()
// arrName.pop();
// console.log(arrName);
// console.log(arrName.shift());
// console.log(arrName);
// Objects
// const obj = {
//     fullName: 'Amjad Javed',
//     birthYear: 2005,
//     calcAge: function(){
//         // return 2025-obj.birthYear;
//         return 2025-this.birthYear;
//     }
// }
// Access
// Dot and Bracket Notatin
// // Dont
// console.log(obj.fullName);
// console.log(obj['fullName']);
// const age3 = obj.calcAge();
// console.log(age3);
// Loops
// For loop
// const arr4 = [2,'jl',23,null,undefined,323,3232,234,23]
// for(let i=0;i<=arr4.length-1;i++){
//     console.log(arr4[i]);
// }
// const arry=["ali",223,null,undefined,323];
// console.log(arry[2]);
// const arry=["Hassan Ali",22,44,["fahad",100,98],{
// name:'Amjad Ali',
// age:20
// }
// ]
// console.log(arry[3][0]);
// const change=arry.unshift('Ameen');
// console.log(arry);
// const rechange=arry.push('Amjad Hussain');
// console.log(arry);
// const remove=arry.shift();
// console.log(arry);
// console.log(remove);
// const reremove=arry.pop();
// console.log(arry);
// console.log(reremove);
// console.log(arry.length-1);
// console.log(arry);
// const obj={
//     name:'Amjad Ali',
// }
// // Loops
// const arr = [23,32,23,'Subhan',{firstName: 'subhan'},null];
// for(let i=0;i<=arr.length-1;i++){
//     console.log(`Position ${i+1}: ${arr[i]}`); 
// }
// Loops with break and continue statements
// Temperature device. It gets all the readings in an array. There can be a sensor error. All values print. But don't print error.
// const temp = [102,98,78,103,56,'error',23,32,'error',null,undefined];
// for(let i =0;i<=temp.length-1;i++){
//     if(typeof temp[i]!=='number') continue;
//     else{
//         console.log(temp[i]);
//     }   
// // }
// const compArr = ['Subhan','Amjad','Ahmad','Nouman',23,'lsjdo','sjdl'];
// for(let i=0;i<=compArr.length-1;i++){
//     if(typeof compArr[i]==='number') break;
//     else{
//         console.log(compArr[i]);
//     }
// }
// Looping Backword
// const loopArr = [23,32,32,32,21,23,5,3,23,2];
// for(let i = loopArr.length-1;i>=0;i--){
//     console.log(loopArr[i]);
// }
// Developer Skills
// Mentality
// ALi, web developement, tutorials, vidoes, paid course
/*
Copy and Paste
Excercise Or Practice
New challenge: Frustrated (Dismotivated)
Course html 10 course
web develeopment 
degree
Job Degree Companies 
He cannot make even a simple app
I cannot do anything
He know at first time
Scientifically: code type 
Moticated 10 12 days
Practice watch less and code more
Isolation Commnunity; Motivated
Community? Code post something community people respect
respect to do work.
degree is nothing if you cannot code well: Teacher
0*/
// Problem solcing 
// Problem 
/*
1- Understand the Problem statement properly
2- Divide and conquer
3- Sudo Code and flowchart
4- Using google, chatgpt 
*/
// Problem
// Project Manager: Make a function that reverce anything that is given. Ali directly code.
// function what does it get? Array , number , string Array reverse 
// Reverse
// [1,2,3] 3,2,1
// Divide and conquer
/*
1- Function
2- Type array typeof 
3- Array reverse .reverse()
*/
// Sudo Code
/*
function (value){
if(type of value === 'array') value.reverse()
else if (typeof number or string ) return value
}
// */
// const userValue = prompt("Enter a value.");
// function valueTaker(value){
//     if(value[0]==='['&&value[value.length-1]===']') console.log(value.reverse());
//     else if(typeof value==='number') console.log(value*2);
//     else if(typeof value==='string') console.log(value.toUpperCase());
// }
// const arr = [23,32,32];
// console.log(arr.reverse());
// 4 steps
// Identify
// touble shoot and fix
// read
// Prevent
//2 
// console
// debugger great bug
// const newFunction = function (){
//     const userPrompt = Number(prompt("enter a number"));
//     console.log(userPrompt,typeof userPrompt);
//     return userPrompt+2;
// }
// console.log(newFunction());
// argumet country and papulation in1440 millons which is abut perndgt ot the word 7900
// function calcPercentage(country,papulation){
//  console.log(`The papulation of ${country} is ${papulation} which is about ${papulation/7900*100} of the world`);
// }
// calcPercentage("China",1440);
// console.log(calcPercentage);
// kitnay gram toli aur kilo kitnay ki thi aur jitni toli utni price da

// const priceChecker=function(oneKg,userNeed){
//     console.log(`One kg sukger has price ${oneKg} and user wants ${userNeed} gram suger Then his Total price will be ${oneKg/1000*userNeed}`);
// }
// priceChecker(300,250);
// console.log(priceChecker);
// total/1000=...gram and mltyply...*250
// let user1=Number(prompt("Enter the fisrt number"));
// let user2=Number(prompt("Enter 2nd number"));
// let operation=prompt("Enter an operation you want");
// if(operation=='+') console.log(user1+user2);
// else if(operation=='-') console.log(user1-user2);
// else if(operation=='/') console.log(user1/user2);
// else if(operation=='*') console.log(user1*user2);
// else console.log('Wrong operation')
// DOM
// Document object model
// console.log("how are you");
// console.error("how are you");