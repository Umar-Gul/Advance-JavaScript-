const num = [1, 2, 3, 4, 5]
let double = num.map((n) => {
    return n * 2
})
console.log(double);

let users = ['Umar Gul', 'Qarar', 'Ali']
let usernames = users.map((name) => {
    return '$' + name.toUpperCase() + ' Don'
})
console.log(usernames);

let nums = [5, 10, 15]
let triple = nums.map(n => n * 3)
console.log(triple);

let product = [
    { name: "Phone", price: 2000 },
    { name: "Laptop", price: 20000 }

]

let names = product.map(n => n.name)
let price = product.map(n => n.price)
console.log(names);
console.log(price);

let items = ["🍎", "🍌", "🍇"];
let fruits = items.map((items, i) => `${i + 1}. ${items}`)
console.log(fruits);

let number = [1, 2, 3, 4, 5, 6, 7, 8]
let evenSquares = num
.filter(n => n % 2 === 0)
.map (n => n*n)
console.log(evenSquares);

//Filter
console.log('Filter Methord');

let arr = [1, 2, 3, 4, 5, 6, 7, 8]
let even = arr.filter((n) => {
    return n % 2 === 0

})
 let doubled = even.map((n) => {
    return n*n
 })

console.log(even);
console.log(doubled);


let age = [20, 23, 24, 35, 56, 57, 50]
// let adult = age.filter((age) => {
//     return age >= 25
// })
// console.log(adult);

let adult = age.filter((age) => age >= 22)
console.log(adult);


const allUser = [
    {name : 'Umar Gul', age : 25},
    {name: "Ali", age: 20}, 
    {name: "Ahmad", age: 12}
]
const adults = allUser
.filter(users => users.age >= 18)
.map(users => users.name)
console.log(allUser);

let user = [
  { name: "Ali", age: 25 },
  { name: "Sara", age: 17 },
  { name: "John", age: 30 }
];

let adultNames = user
  .filter(user => user.age >= 18)
  .map(user => user.name);

console.log(adultNames);


//Reduce Methord
console.log('Reduce Methord');


const numbers = [10, 20, 30, 40]
const total = numbers.reduce((acc, curr) => acc + curr, 0)
console.log(total);


//Map, filter, Reduce
const array = [1, 2, 3, 4, 5, 6]
const doubleArr = array.map((n) => n*n)
console.log(doubleArr);

const evenNum = array.filter((number) => number % 2 === 0)
console.log(evenNum);

const sum = array.reduce((acc, n) => acc + n, 0)
console.log(sum);
















