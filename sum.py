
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

    