// console.log('hello')



// const arr = [1, 2, 3, 4, 5];
// const sum = arr.reduce((acc, val) => acc + val, 0);
// console.log(sum);

function greet(name){
    console.log(`Hello, ${name}!`);
}

function processuser(callback){
    const name='john';
    callback(name);
}

processuser(greet);

function repeat (n, action){
    for (let i = 0; i <= n; i++){
        action(i);
    }
}
console.log("start");
repeat(3, (i) => console.log("step " + i));
console.log("end");

console.log("1.start");
setTimeout(function(){      
    console.log("3. middle callback function");
}, 1000);
console.log("2. end of script");

function sayhello(name){
    console.log("hello,"+ name +"!");
}

setTimeout(sayhello, 1000, "ravi");

const id = setTimeout ( () => {

    console.log ("this never prints");

}, 2000);

cleartimeout(id);

console.log("timers set ");