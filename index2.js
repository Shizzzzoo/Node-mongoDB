const express = require('express');
const app = express();

const reqFilter=(req,res,next) => {
  if(!req.query.age){
    res.send('please provide age');
  }
  else if(req.query.age<18){
    res.send('you ain\'t allowed');
  }
  else{
    next();
  }
}

//app.use(reqFilter);
app.get('/',(req,res)=>{
  res.send('welcome to home page');
})

app.get('/profile',reqFilter,(req,res)=>{
  res.send('nana');
});

app.listen(4500,()=>{
  console.log('server is serving!');
:});
