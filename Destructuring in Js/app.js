// Array Destructuring
const [a, b] = [10, 20];
console.log(a, b);

// Swapping values:
let x = 1,
  y = 2;
[x, y] = [y, x];
console.log(x, y);

// Skipping values:
const arr = [1, 2, 3];
const [first, , third] = arr;
console.log(first, third);

// Object Destructuring
const user = {
  name: "Umar Gul",
  age: 25,
};
const { name, age } = user;
console.log(name, age);
const { name: fullName, age: year } = user;
console.log(fullName, year);

// Default values:
const { role = "guest" } = user;
console.log(role);

// Nested Object Destructuring
const person = {
  PerName: "Umar Gul",
  perAge: 22,
  address: {
    city: "Peshawar",
    state: "KPK",
  },
};
const { PerName, perAge, address } = person;
console.log(PerName, perAge, address );
const {
  address: { city = "Parachinar" },
} = person;
const {
  address: { state },
} = person;
console.log(city, state);

//  Destructuring in Function Parameters
const greet = (fullName, age) => {
  console.log(`Hello Mr ${fullName} your age is ${age}`);
};
greet({ fullName: "Umar Khan", age: 22 });
greet();

// Rest Operator with Destructuring
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [one, two, three, ...rest] = array;
console.log(one, two, three, rest);

const obj = {
  Fname: "UmarGul",
  id: 1,
  Dept: "BSSE",
  uni: "ICUP",
};
const { Fname, ...restData } = obj;
console.log(Fname, restData);

//spread operator with destructuring
const arr1 = [1, 2, 4, 5];
const arr2 = [3, 6, 7, 8]

console.log(...arr1, ...arr2);

//Spreading in Function Arguments
function add(a, b, c) {
  return a + b + c

}
const value = [10, 20, 30]
console.log(...value);

console.log(add(...value));



