function reverseString(str) {
    return str.split("").reverse().join("");
}

let str = prompt("Enter a string:");

console.log("Original String: " + str);
console.log("Reversed String: " + reverseString(str));
