var a=5;
let b="Hello";
const c=4;

console.log(a,b,c);

let age=25;
if(age>=18){
    console.log("Adult");
}else{
    console.log("Minor");
}

for (let i=0;i<5;i++){
    console.log(i);
}

while(age<30){
    console.log("Still young");
    age++;
}
nums=[1,2,3,4,5];
nums.forEach(num=> console.log(num));

console.log(nums.map(num=>2));
console.log(nums.filter(num => num % 2 === 0));
console.log(nums.reduce((acc,num)=>acc+num,0));


try{
    throw new Error("An error occured");
}
catch (e){
    console.error(e.message);
}
finally {
    console.log("Execution completed")
}

//Function with template literals
function greet(name){
    console.log('Hello,${name}!');
}
greet("Alice");



let person='hello{name}',welcome;
console.log('${person},welcome to the platfrom!');


//Arrow function
const add=(x,y)=> x+y;
console.log(add(3,4));

//schedulers 
setTimeout(function(){
    console.log("This runs after 3 seconds");
},3000);

setInterval(function(){
    console.log("This runs every 2 seconds");
},2000);

//callbackfunction
 function doHomework(subject,callback){
    console.log('Starting my ${subject}homework.');
    callback();
 }
 doHomework('math',function(){
      console.log('Finished my homework');
 });

 //Promises
 let promises=new Promise (function (resolve,reject){
    let success = true;
    if(success){
        resolve("Promise resolved sucessfully");
    }else{
        reject("Promise rejected");
    }

 });

 promises.then(function(message){
    console.log(message);
 }).catch(function(message){
    console.error(message);
 })

 //fetch API
 fetch('https://jsonplaceholder.typicode.co0m/users')
     .then(response => response.json())
     .then(data => console.log(data))
     .catch(error => console.error('Error fetching users:',error));

//Async/Await
async function fetchusers(){
    try{
        let response=await fetch('https://jsonplaceholder.typicode.com/posts')
        let data= await response.json();
        console.log(data);
    }catch(errror){
        console.error('Error fetching users:',error)
    }
}
















