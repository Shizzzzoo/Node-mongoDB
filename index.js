//importing a module/file from system locally
const app = require('./app')
console.log(process.time);
console.log(process.env.USER); //prints the system user name 
let a = 10;
let b = 20;
//calling methods and members from module 

app.add(app.data,b);
app.hey;  

let nums = [1,2,3,4,5,6];

let even = nums.filter(
  (item) => {
       return item%2==0;
  }
)

console.warn(even);

// core modules:
// console
// fs , buffer , https , database connectivity

//fs 

const fs = require('fs')

let script = `
import tkinter as tk

class Calculator:
        """A simple calculator application using Tkinter."""
        def __init__(self, master):
            self.master = master
            master.title("Python Calculator")

            self.expression = ""
            
            # Create a text entry field to display the expression and result
            self.equation_label = tk.Entry(master, width=35, borderwidth=5)
            self.equation_label.grid(row=0, column=0, columnspan=4, padx=10, pady=10)

            # Define the buttons for the calculator
            buttons = [
                '7', '8', '9', '/',
                '4', '5', '6', '*',
                '1', '2', '3', '-',
                'C', '0', '=', '+'
            ]

            # Use a list to hold the button widgets
            self.button_widgets = []
            
            # Create and place the buttons in a grid
            row_val = 1
            col_val = 0
            for button in buttons:
                action = lambda x=button: self.button_click(x)
                if button == '=':
                    button_widget = tk.Button(master, text=button, padx=30, pady=20, command=action)
                else:
                    button_widget = tk.Button(master, text=button, padx=20, pady=20, command=action)
                
                button_widget.grid(row=row_val, column=col_val, padx=5, pady=5)
                self.button_widgets.append(button_widget)
                
                col_val += 1
                if col_val > 3:
                    col_val = 0
                    row_val += 1

        def button_click(self, char):
            """Handles the logic for each button click."""
            if char == 'C':
                self.expression = ""
                self.equation_label.delete(0, tk.END)
            elif char == '=':
                try:
                    # Use eval() to evaluate the expression. This is simple but be cautious with untrusted input.
                    result = str(eval(self.expression))
                    self.equation_label.delete(0, tk.END)
                    self.equation_label.insert(0, result)
                    self.expression = result
                except:
                    self.equation_label.delete(0, tk.END)
                    self.equation_label.insert(0, "Error")
                    self.expression = ""
            else:
                self.expression += str(char)
                self.equation_label.delete(0, tk.END)
                self.equation_label.insert(0, self.expression)

    # Main part of the script
if __name__ == "__main__":
        root = tk.Tk()
        my_calculator = Calculator(root)
        root.mainloop()

    `
    fs.writeFileSync("sum.py",script);
    
    //print directory name and file name 
     
    console.log("directory name:", __dirname);
    console.log("file name:", __filename);
    
    //making a basic server and getting the ouput in the browser 
    //http module
   /* const http = require('http');
    
    let songLyricshtmlCode = `hello`
    
    const myServer = http.createServer(
               (req,resp) => {
               resp.write(songLyricshtmlCode);
               resp.end();
                   }
                );
    
    myServer.listen(4500);
   */  
    //colors module
    const colors = require("colors");
    
    console.log('cyan text'.bgGreen);
const express = require('express')
const app2  = express();
const path = require('path');
const fpath = path.join(__dirname, 'files');

app2.use(express.static('/home/sahlyu/Documents/front-end-related'));
/*
app2.get('',(req,res) => {
  console.log(req.query.name);
  res.send(fs.readFile( 'home/sahlyu/Documents/front-end-related/songLyrics.html', 'utf8', (err,dat)=>{ console.log(dat);}));
});*/

app2.listen(4500);
