/**
 * Array
 * Membuat array bisa dengan:
 * 1. []
 * 2. array ()
 */

const fruits = ["Apel", "Anggur", "Jeruk"];
const animals = Array("Kucing", "Singa", "Elang");

fruits.push("Mangga"); // push buat nambahin dibelakang
console.log(fruits);

animals.unshift("Sapi"); // unshift nambahin di depan
console.log(animals);

// fruits.shift(); // hapus dari depan
// animals.pop(); // hapus dari belakang

// fruits.forEach((fruit)=> console.log(fruit)); 
// animals.forEach((animal) => console.log(animal));

const fruitsUpper = fruits.map((fruit) => fruit.toUpperCase()); // toUpperCase memperbesar tulisan 
console.log(fruitsUpper);

const longNameFruits = fruits.filter((fruit) => fruit.length > 5);
console.log(longNameFruits);

const combine = [ ...fruits, ...animals];

const foundItems = combine.find((item) => item == "Apel");
console.log(foundItems);
