// Step 1: Initialize the array
let names = ["John", "Jane", "Doe", "Alice", "Bob"];

// Step 2: Print all names
console.log("Original Names:");
names.forEach(name => console.log(name));

// Step 3: Add "Eve"
names.push("Eve");

// Step 4: Remove "Doe"
let index = names.indexOf("Doe");
if (index !== -1) {
    names.splice(index, 1);
}

// Step 5: Sort alphabetically
names.sort();

// Step 6: Check if "Alice" exists
if (names.includes("Alice")) {
    console.log("Alice is present");
} else {
    console.log("Alice is not present");
}

// Step 7: Convert all names to uppercase
let uppercaseNames = names.map(name => name.toUpperCase());

// Step 8: Print uppercase names
console.log("Uppercase Names:");
console.log(uppercaseNames);