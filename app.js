const fruits = ["apple", "banana", "mango"];
const [fruit1, fruit2] = fruits;
console.log("1:", fruit1, fruit2);

let a = 5;
let b = 10;
[a, b] = [b, a];
console.log("2:", a, b);

const colors = ["red"];
const [color1, color2 = "green", color3 = "blue"] = colors;
console.log("3:", color1, color2, color3);

const numbers = [10, 20, 30];
const [first, , third] = numbers;
console.log("4:", first, third);

const nums = [1, 2, 3, 4, 5];
const [firstNum, ...others] = nums;
console.log("5:", firstNum, others);

const person = { name: "Ali", age: 25, city: "Lahore" };
const { name, age } = person;
console.log("6:", name, age);

const user = { name: "Sara", email: "sara@gmail.com" };
const { name: personName } = user;
console.log("7:", personName);

const book = { title: "JavaScript Basics" };
const { title, rating = 5 } = book;
console.log("8:", title, rating);

const user2 = {
  id: 12,
  address: {
    city: "Islamabad",
    zip: "44000"
  }
};
const {id,  address: { city } } = user2;
console.log("9:", id, city);

const laptop = {
  brand: "Dell",
  model: "XPS 13",
  price: 250000,
  color: "Silver"
};
const { brand, model } = laptop;
console.log("10:", brand, model);

function greet({ name, role }) {
  console.log("11: Hello", name, "- Your role is", role);
}
greet({ name: "Osama", role: "Teacher" });

function add([x, y]) {
  return x + y;
}
console.log("12:", add([5, 7]));

function getUserInfo() {
  return ["Ali", "ali@example.com"];
}
const [username, email] = getUserInfo();
console.log("13:", username, email);

const posts = [
  { id: 1, title: "Hello" },
  { id: 2, title: "World" }
];
const [{ title: title1, id: id1}, { title: title2, id: id2}] = posts;
console.log("14:", id1, title1, id2, title2);

// 15. Destructure Object with Array Property
const developer = {
  name: "Ali",
  skills: ["JavaScript", "React", "Node"]
};
const { skills: [firstSkill] } = developer;
console.log("15:", firstSkill);
