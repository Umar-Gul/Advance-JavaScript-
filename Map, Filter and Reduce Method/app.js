function greet(name) {
    return 'Hello '+ name
}
function processName(cb) {
    console.log(cb('Umar'));
    
    
}

processName(greet)

// Map
const number = [1, 2, 3]
const double = number.map(num => num * 2)
console.log(double);

const name = ['umar', 'ali', 'hafsa', 'sara']
const upperCaseName = name.map(n => n.charAt(0).toUpperCase() + n.slice(1))
console.log(upperCaseName);


// Filter
const ages = [12, 34, 15, 31, 40]
const adult = ages.filter(adults => adults >= 18)
console.log(adult);

const people = [
    {name: 'Umar', age: 18},
    {name: 'Hafsa', age:22},
    {name: 'Ali', age: 12}
]
const adultPeople = people.filter(person => person.age >= 18)
console.log(adultPeople);



// Reduce
const numbers = [1, 2, 3, 4,5]
const sum = numbers.reduce((total, num) => total + num, 0)
console.log(sum);

const cart = [
    {name: 'shoes', price: 2000},
    {name: 'Shirt', price: 2000}
]
const totalPrice = cart.reduce((total, num) => total + num.price, 0)
console.log(totalPrice);

const cartItem = [
  { item: "Shirt", price: 1200 },
  { item: "Shoes", price: 3000 },
  { item: "Watch", price: 2500 }
];

const totalPri = cartItem.reduce((total, price) => total + price.price, 0)
console.log(totalPri);

const cartlist = [
  { item: "Shoes", price: 3000 },
  { item: "Shirt", price: 1200 },
  { item: "Watch", price: 2500 }
];

const filterItem = cartlist.filter(n => n.price >= 2000)
console.log(filterItem);

const discountItem = filterItem.map(n => ({
    item: n.item,
    price: n.price * 0.9
}))
console.log(discountItem);

const totalDiscount = discountItem.reduce((total, n) => total + n.price, 0)
console.log(totalDiscount);











