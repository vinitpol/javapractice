// // console.log('hello')



// // const arr = [1, 2, 3, 4, 5];
// // const sum = arr.reduce((acc, val) => acc + val, 0);
// // console.log(sum);

// function greet(name){
//     console.log(`Hello, ${name}!`);
// }

// function processuser(callback){
//     const name='john';
//     callback(name);
// }

// processuser(greet);

// function repeat (n, action){
//     for (let i = 0; i <= n; i++){
//         action(i);
//     }
// }
// console.log("start");
// repeat(3, (i) => console.log("step " + i));
// console.log("end");

// console.log("1.start");
// setTimeout(function(){      
//     console.log("3. middle callback function");
// }, 1000);
// console.log("2. end of script");

// function sayhello(name){
//     console.log("hello,"+ name +"!");
// }

// setTimeout(sayhello, 1000, "ravi");

// const id = setTimeout ( () => {

//     console.log ("this never prints");

// }, 2000);

// cleartimeout(id);

// console.log("timers set ");

// setTimeout(() => {
//     console.log("this will run after 10 seconds");
// }, 10000);


// function calculate (a,b,callback){
//     return callback(a,b);
// }

// const add = (a,b) => a + b;
// const subtract = (a,b) => a - b;
// const multiply = (a,b) => a * b;
// const divide = (a,b) => a / b;

// console.log(calculate(10,5,add));
// console.log(calculate(10,5,subtract));
// console.log(calculate(10,5,multiply));
// console.log(calculate(10,5,divide));

// function onload(){
//     console.log("data loaded");
// }

// console.log ("loading data...");
// setTimeout(onload, 3000);

// let count = 4;

// const timer = setInterval(() => {
//     console.log(count);
//     count--;
//     if (count === 0) {
//         console.log("lift off!");   
//         clearInterval(timer);
//     }
// }, 1000);

// function promiseExample() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const success = true; // Change this to false to test rejection
//             if (success) {
//                 resolve("Data loaded successfully!");
//             } else {
//                 reject("Failed to load data.");
//             }
//         }, 2000);
//     });
// }

const delay = (ms, v) =>
new Promise((res) => setTimeout(() => res(v), ms));
async function showProfile() {            
  console.log("Loading...");
const user = await delay(300, "Asha");  // pauses this function only
  console.log("User:", user);
const age = await delay(300, 21);       
  console.log("Age:", age);
return "Profile complete";              
}
showProfile().then(console.log);
console.log("Main code keeps running");


function getData(ok) {                 
// returns a promise
return ok
    ? Promise.resolve("Data received")
    : Promise.reject(new Error("Network error"));
}
async function load(ok) {
    try {
        const data = await getData(ok);
        console.log("Success:", data);
    } catch (err) {
        console.log("Caught:", err.message);
    } finally {
        console.log("Finished");
    }
}
load(true).then(() => load(false));



fetch("https://jsonplaceholder.typicode.com/users/1") // Promise
  .then((response) => {
if (!response.ok) throw new Error("HTTP " + response.status);
return response.json();               
  })
  .then((user) => {
    console.log(user.name);
    console.log(user.email);
  })
// parse the JSON body
// use the data
  .catch((err) => console.log("Failed:", err.message)); 


  // Program: load users and todos in parallel
const BASE = "https://jsonplaceholder.typicode.com";
async function getJSON(path) {                  
// reusable helper
const res = await fetch(BASE + path);         
// send request
if (!res.ok) throw new Error("HTTP " + res.status);
return res.json();                            
  }
main();
// parse body
async function main() {
try {
const [users, todos] = await Promise.all([  // run in parallel
getJSON("/users?_limit=3"),
getJSON("/todos?_limit=3"),
    ]);
    users.forEach((u) => console.log(u.id + ". " + u.name));
    console.log("Todos loaded:", todos.length);
  } 
catch (err) {
    console.log("Error:", err.message);
  }
}

// Return a promise that resolves after 1 second with {id, name}, orrejects when id is 0 or less. Use then/catch, then rewrite with
// async/await.

function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                reject(new Error("Invalid ID"));
            } else {
                resolve({ id, name: `User ${id}` });
            }
        }, 1000);
    });
}

// Using then/catch
getUser(1)
    .then((user) => console.log(user))
    .catch((err) => console.log("Error:", err.message));

// Using async/await
async function showUser(id) {
    try {
        const user = await getUser(id);
        console.log(user);
    } catch (err) {
        console.log("Error:", err.message);
    }
}
showUser(1);
//Mix console.log, setTimeout 0, a 
//Promise.then and 
//queueMicrotask. Write the output 
//first, then run it to check.

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
queueMicrotask(() => console.log("4")); 


//Fetch posts and users from 
//jsonplaceholder in parallel, print 
//the first 5 post titles and handle 
//errors with try/catch.

async function fetchPostsAndUsers() {
    try {
        const [posts, users] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/posts?_limit=5").then(res => res.json()),
            fetch("https://jsonplaceholder.typicode.com/users?_limit=5").then(res => res.json())
        ]);

        posts.forEach(post => console.log(post.title));
    } catch (error) {
        console.error("Error:", error.message);
    }
}

fetchPostsAndUsers();
//=> sign ming is arrow fuction 

//if-else statement
const age = 20;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}
console.log("End of program.");

// else statement
if (age < 0) {
    console.log("Invalid age.");
} else if (age < 18) {
    console.log("You are a minor.");
} else {
    console.log("You are an adult.");
}


let student = {
    name: "sanket sir",
    age: 30,
    grade: "A",
    isGraduated: true
}
console.log(student.name); // sanket sir
console.log(student.age);
console.log(student.grade);
console.log(student.isGraduated);
