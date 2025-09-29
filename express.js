const express = require('express')

const app = express();
app.set('view engine','ejs');
app.get('', (req,res) => {
    res.send('hello , this is home page ');
});
app.get('/aboutUs', (req,res) => {
    res.send('hello , this is about us page ');
});
app.get('/profile',(_,res) => {
  const user={
    'name':'sahl',
    'age': 18,
    'college':'NIT',
    'skills':['php','c++','python']
  } 
  res.render('profile',{user});
});
app.get('/login',(_,resp) =>
{   
    const logDetails={
      'name':"egg",
      'age':"egg",
      'password':'egg'
    }
    resp.render('login',{logDetails});
  })
app.listen(4200);
