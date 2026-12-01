function reverseString(str) {
    return str.split("").reverse().join("");
}

let str = "Hello";
console.log("Reversed String: " + reverseString(str));
