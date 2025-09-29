let a=10;
let b=0;

let pr = new Promise((resolve,reject) =>{

    setTimeout(()=>{
    resolve(30)
  }, 2000);
})

let pr2 = new Promise((resolve,reject)=>{
   
   setTimeout(() => {
    resolve('acbd');
    })
},2000);

console.log("hello");
setTimeout( ()=>{
  console.log("yo ");
},1000);

pr.then((data) => {

   b = data;
  console.log(a+b);
})

pr2.then((text)=>{
console.log('yoshini'+ text);
})
