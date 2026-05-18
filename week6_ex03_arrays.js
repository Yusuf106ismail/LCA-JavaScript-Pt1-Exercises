//TODO: Create an empty array called colors
let colors = [];
//TODO: Add three colors to the array using push()
colors.push("red", "blue", "green");
//TODO: Create another array called numbers with five numbers
let numbers = [10, 20, 30, 40, 50];
//TODO: Remove the last color from the colors array
//pop() removes and returns the last element ("green")
colors.pop();
//TODO: Add a new color to the begining of the colors array
colors.unshift("purple");
//TODO: Print the length of both arrays
console.log("Length of colors array:", colors.length); //output: 3
console.log("Length of numbers arrays:", numbers.length); //output: 5
//Optional: Lets see what the final colors array looks like
console.log("Final colors:", colors); //Output: ["purple", "red", "blue"]
