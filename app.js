function hello() {
  console.log("hello");
}
function add(x,y) {
  console.warn(x+y);
}
let c =30;
module.exports={
  hey: hello,
  add: add,
  data: c 
}
