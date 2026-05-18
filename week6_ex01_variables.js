//TODO: Create a variable called FirstName and store ur first name in it
const firstName = "Yusuf";
//TODO: Create a variable called lasteName and store ur last name in it
const lastName = "Ismail";
//TODO: Create a variable called age using let (you will modify this later)
let age = 23;
//TODO: Create a fullName variable that combines firstname and lastname
// We use a space string " " in the middle so the names dont run together
const fullName = firstName + " " + lastName;
//TODO: Print a greeting to the console using these variables
console.log(
  "Hello, my name is " + fullName + " and i am " + age + " years old.",
);
//TODO: Try changing the age variable to a different value
age = 24; // Since 'age' was declared with 'let', we can reassign it
//Printing again to verify the age updated successfully
console.log("Next year, i will be " + age + " years old.");
