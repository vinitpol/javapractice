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


function calculate (a,b,callback){
    return callback(a,b);
}

const add = (a,b) => a + b;
const subtract = (a,b) => a - b;
const multiply = (a,b) => a * b;
const divide = (a,b) => a / b;

console.log(calculate(10,5,add));
console.log(calculate(10,5,subtract));
console.log(calculate(10,5,multiply));
console.log(calculate(10,5,divide));

function onload(){
    console.log("data loaded");
}

console.log ("loading data...");
setTimeout(onload, 3000);

let count = 10;

const timer = setInterval(() => {
    console.log(count);
    count--;
    if (count === 0) {
        console.log("lift off!");   
        clearInterval(timer);
    }
}, 1000);

function promiseExample() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Change this to false to test rejection
            if (success) {
                resolve("Data loaded successfully!");
            } else {
                reject("Failed to load data.");
            }
        }, 2000);
    });
}