
// function goWebsite() {
//     let a = prompt("enter your number")
//     if (a>90) {
//         document.writeln("You are topper in  class")
//     }
//     else if (a>=70&&a<=90) {
//         alert("You Have pass in Exam with high no")
//     } 
//     else if(a>=33&&a<=70){
//         alert("you are  also  passed their exam ")
//     }
//     else {
//         alert("you are failed")
//     }
// }
// function loan() {
//     let a = prompt("enter your percentage ")
//     if (a>70) {
//         document.writeln("you are achieve a loan")
//     }
//     else if(a<=70&&a>=50){
//        alert("you are eligible to loan")
//     }
//     else{
//         alert("you are not achieve loan")
//     }
// }
// function changeText() {
//     alert("Form Are Successfully Submitted")
// }
// function submitForm() {
//       let email = document.getElementById("email".valueof);
//       let name = document.getElementById("name").value;

//       if (email === "" || name === "") {
//         alert("Please fill in both fields");
//       } else {
//         document.writeln("Welcome your name is " + name + "! Your email is " + email);
//       }


// }
// function loanEligibility() {
//     let i = prompt("enter your income")
//     if (i>100000) {
//        alert("you are achive this loan") 
//     }
//     else if (i>=50000 && i<=100000) {
//         alert("you are also acheive this loan")
//     } else {
//         alert("you are not acheive this loan")
//     }
// }
// function sum(a,b,c=3) {
//   console.log( a*b+c)
// }
// sum(6,7)
// function showName() {
//   document.getElementById("btn").innerHTML=("ashwani")
// }
// function nice(name) {
//     console.log("hey " +name+" you are nice")
// }
// nice("ashwani")
// nice("sahil")
// function changeColor() {
//     document.getElementById("btn").style.backgroundColor="red"
//        document.getElementById("btn").style.color="black" 
// }
// let quantity = 1;

// function increase() {
//   quantity++;
//   document.getElementById("qty").value = quantity;
// }

// function decrease() {
//   if (quantity > 1) {
//     quantity--;
//     document.getElementById("qty").value = quantity;
//   }
// }

// const names1 = [
//   "Alice", "Bob", "Charlie", "David", "Emma",
//   "Frank", "Grace", "Helen", "Ian", "Jack"
// ];

// const names2 = [
//   "Liam", "Noah", "Olivia", "Ava", "Sophia",
//   "Mason", "Ethan", "Isabella", "Lucas", "Mia"
// ];

// function showNames1() {
//   displayNames(names1);
// }

// function showNames2() {
//   displayNames(names2);
// }

// function displayNames(names) {
//   const list = document.getElementById("nameList");
//   list.innerHTML = ""; // clear old names

//   names.forEach(name => {
//     const li = document.createElement("li");
//     li.textContent = name;
//     list.appendChild(li);
//   });
// }


// function displayDate() {
//   document.getElementById("data").innerHTML = Date();
// }
// function showIncome() {
//   let a = prompt("enter your income")
//   if (a>1000) {
//     alert("you are over from pobrty line")
//   }
//    else if(a>=500 && a<=1000) {
//     alert("you are stay in pobrty line")
//   } 
//   else {
//     alert("you are below pobrty line ")
//   }
// }
// function formFill() {
//   prompt("enter your name")
//   prompt("enter your email")
//   prompt("enter your age")
//   prompt("enter your gender")
//   alert("your form are successfully submitted")
// }
// document.querySelector(".child").addEventListener("click",(e)=>{
//             alert("child was clicked")
//             e.stopPropagation();
//         })
//          document.querySelector(".childContainer").addEventListener("click",(e)=>{
//             alert("childContainer was clicked")
//              e.stopPropagation();
//         })
//          document.querySelector(".container").addEventListener("click",(e)=>{
//             alert("container was clicked")
//              e.stopPropagation();
//         })
// let a = prompt("enter your first number")
// let b = prompt("enter your second number")
// let sum = parseInt(a) + parseInt(b)
// console.log("")
// function showName() {
//     document.getElementById("data").innerHTML="Sahil Sandhu"
// }
// const names =[
//     "Alice", "Bob", "Charlie", "David", "Emma",
//   "Frank", "Grace", "Helen", "Ian", "Jack"
// ];
// function showName() {
//     displayNames(names)
// }
//  function displayNames(names) {
//     const list = document.getElementById("namelist")
//     list.innerHTML=""
// }
// // let studentName = prompt("Enter student name:");

// // if (studentName === "Sahil Sandhu") {
// //     document.writeln("Duty Time: 9:00 AM - 10:00 AM<br>");
// //     document.writeln("Next Student: Ashwani");
// // }
// // else if (studentName === "Ashwani") {
// //     document.writeln("Duty Time: 10:00 AM - 11:00 AM<br>");
// //     document.writeln("Next Student: Abhi");
// // }
// // else if (studentName === "Abhi") {
// //     document.writeln("Duty Time: 11:00 AM - 12:00 PM<br>");
// //     document.writeln("Next Student: Rohit");
// // }
// // else if (studentName === "Rohit") {
// //     document.writeln("Duty Time: 12:00 AM - 1:00 PM<br>");
// //     document.writeln("Next Student: Nikhil");
// // }
// // else if (studentName === "Nikhil") {
// //     document.writeln("Duty Time: 1:00 AM - 2:00 PM<br>");
// //     document.writeln("Next Student: None");
// // }

// // else {
// //     document.writeln("Student not found");
// // }
// let now = new Date();
// let hour = now.getHours(); // 24-hour format

// if (hour >= 9 && hour < 10) {
//     document.writeln("Duty Time: 9:00 AM - 10:00 AM<br>");
//     document.writeln("Duty worker: Sahil Sandhu<br>");
//     document.writeln("Next worker: Ashwani");
// }
// else if (hour >= 10 && hour < 11) {
//     document.writeln("Duty Time: 10:00 AM - 11:00 AM<br>");
//     document.writeln("Duty worker: Ashwani<br>");
//     document.writeln("Next worker: Abhi");
// }
// else if (hour >= 11 && hour < 12) {
//     document.writeln("Duty Time: 11:00 AM - 12:00 PM<br>");
//     document.writeln("Duty worker: Abhi<br>");
//     document.writeln("Next worker: Rohit");
// }
// else if (hour >= 12 && hour < 13) {
//     document.writeln("Duty Time: 12:00 PM - 1:00 PM<br>");
//     document.writeln("Duty worker: Rohit<br>");
//     document.writeln("Next worker: Nikhil");
// }
// else if (hour >= 13 && hour < 14) {
//     document.writeln("Duty Time: 1:00 PM - 2:00 PM<br>");
//     document.writeln("Duty worker: Nikhil<br>");
//     document.writeln("Next worker: sahil");
// }
// else if (hour >= 14 && hour < 15) {
//     document.writeln("Duty Time: 2:00 PM - 3:00 PM<br>");
//     document.writeln("Duty worker: sahil<br>");
//     document.writeln("Next worker: hussy");
// }
// else if (hour >= 15 && hour < 16) {
//     document.writeln("Duty Time: 3:00 PM - 4:00 PM<br>");
//     document.writeln("Duty worker: hussy<br>");
//     document.writeln("Next worker: ramesh");
// }
// else if (hour >= 16 && hour < 17) {
//     document.writeln("Duty Time: 4:00 PM - 5:00 PM<br>");
//     document.writeln("Duty worker:ramesh<br>");
//     document.writeln("Next worker: rohan");
// }
// else if (hour >= 17 && hour < 18) {
//     document.writeln("Duty Time: 5:00 PM - 6:00 PM<br>");
//     document.writeln("Duty worker:rohan<br>");
//     document.writeln("Next worker: akhil");
// }
// else if (hour >= 18 && hour < 19) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:akhil<br>");
//     document.writeln("Next worker: aditya");
// }
// else if (hour >= 19 && hour < 20) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:aditya<br>");
//     document.writeln("Next worker: dinesh");
// }
// else if (hour >= 20 && hour < 21) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:dinesh<br>");
//     document.writeln("Next worker: rishi");
// }
// else if (hour >= 21 && hour < 22) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:rishi<br>");
//     document.writeln("Next worker: anshul");
// }
// else if (hour >= 22 && hour < 23) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:anshul<br>");
//     document.writeln("Next worker: tanish walia");
// }
// else if (hour >= 23 && hour < 24) {
//     document.writeln("Duty Time: 6:00 PM - 7:00 PM<br>");
//     document.writeln("Duty worker:tanish walia<br>");
//     document.writeln("Next worker: None");
// }
// else {
//     document.writeln("No duty scheduled at this time.");
// }
// function result() {
//     let a =Number(prompt("enter your roll no"));
//     switch (a) {
//         case 1:
//            alert("sahil is pass") 
//             break;
//             case 2:
//            alert("shubam is fail") 
//             break;
//             case 3:
//            alert("abhi is pass") 
//             break;
//             case 4:
//            alert("sandhu is fail") 
//             break;
//             case 5:
//            alert("ashwani is pass") 
//             break;
//             case 6:
//            alert("rohit is fail") 
//             break;

//         default:
//              document.writeln("do not exist")
//             break;

//     }
// }
// result();

// function showLoanIntrest() {
//     let salary= Number(document.getElementById("salary").value);

//     let result= document.getElementById("result");
//     if(salary<=0){
//         result.innerHTML="please enter your  salary"
//     }
//     else if(salary<20000){
//         result.innerHTML="Not eligible for a loan (minimun salary 20000)"
//     }
//     else if(salary<30000){
//         result.innerHTML="Eligible for a low loan(100000)"
//     }
//     else if(salary<50000){
//         result.innerHTML="Eligible for a medium loan(500000)"
//     }
//     else{
//         result.innerHTML="Eligible for a high loan(1000000)"
//     }
//         }
      
// function showAge() {
//     let age = Number(document.getElementById("age").value);
//     let message;

//     if (age >= 20 && age <= 60) {
//         message = "You are eligible for a loan.";
//     } else {
//         message = "You are NOT eligible for a loan.";
//     }

//     document.getElementById("data").innerText = message;
// }

// function showLoanIntrest() {
//     let name = document.getElementById("name").value;
//     let salary= Number(document.getElementById("salary").value);
   
//     let age = Number(document.getElementById("age").value)
//     let result= document.getElementById("result");

//     if (age<20 || age>60) {
//         result.style.color="red"
//         result.innerText="Sorry " + name + " you are under 20 ";
//         return false;
//     }
    
//     if  (salary<15000) {
//         result.style.color="red"
//         result.innerText ="Sorry "  + name + " loan rejected (salary too low)"
//     }
//     else  if (salary>=15000 && salary<30000){
//          result.style.color="yellow"
//         result.innerText=" Congrats " + name + " you achieve a loan of 3,00,000"
//     }
//     else if (salary>=30000 && salary<50000){
//          result.style.color="brown"
//         result.innerText=" Congrats " + name + " you achieve a loan of 5,00,000"
//     }
//     else{
//          result.style.color="green"
//         result.innerText=" Congrats " + name + " you achieve a loan of 5,00,0000"
//     }
//   return false;
// }
//  let a =5;
//  for (let a = 0; a < 10; a++) {
//   console.log(a)
    
//  }
// function showuser() {
    

// const user =["ashwani","abhay","tanish","priyam","aman"]
// let len=user.length;
// let text;
// for (let i = 0; i < len; i++) {
//     text+=user[i]
// }
// document.getElementById("data").innerHTML= user;

// }



// // // second class data
// function showuser2() {
//     const user2 =["rohit","sahil","abhi","ronit","rahul"]
// let len2=user2.length;
// let text;
// for (let i = 0; i < len2; i++) {
//     text+=user2[i]
// }
// document.getElementById("data2").innerHTML= user2;

// }



// function showuser3() {
//     const user3 =["shubham","aditya","rishi","dinesh","abu"]
// let len3=user3.length;
// let text;
// for (let i = 0; i < len3; i++) {
//     text+=user3[i]
// }
// document.getElementById("data3").innerHTML= user3;d

// }

// const fruits =["orange","apple","banana","mango"];
// let len4 = fruits.length
// document.getElementById("demo").innerHTML=len4;
// const cars = ["bmw","scorpio","thar","alto"];
// let myList = cars.toString();
// document.getElementById("demo").innerHTML=myList;
// let car = cars.pop();
// document.getElementById("demo").innerHTML=car;
// alert(cars);
// let car=cars.shift()
// document.getElementById("demo").innerHTML=car;
// alert(cars)
// let car = cars.unshift("harry");
// document.getElementById("demo").innerHTML=car;
// alert(cars)
// let car = cars.push("harry")
// document.getElementById("demo").innerHTML=car;
// alert(cars)
// let car = cars.slice(1,2)
// document.getElementById("demo").innerHTML=car;
// alert(cars)
//  let car = cars.splice(1,2)
// document.getElementById("demo").innerHTML=car;
// alert(cars)
// document.getElementById("demo").innerHTML=cars.join(" and ");
// alert(car)
// const number1=[1,2,3];
// const number2=[5,6,7];
// const numbers = number1.concat(number2);
// document.getElementById("demo").innerHTML=numbers;
// function toggleMenu() {
//   document.getElementById("menu").classList.toggle("active");
// }
