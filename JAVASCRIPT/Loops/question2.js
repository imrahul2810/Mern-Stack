const prompt = require("prompt-sync")();

let num = Number(prompt("Enter your number :"));

if (((num / 2) * 2) === num) {
    console.log("Number is Even");
} else {
    console.log("Number is Odd");
}