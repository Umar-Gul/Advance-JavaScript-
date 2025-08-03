// document.getElementById('demo').innerHTML = 'Today about document object model'
// let demo = document.getElementById('demo')
// demo.style.color = 'gray';

// const element = document.getElementsByTagName('p')
// element.innerHTML = 'from tagName'
// document.getElementById('para').innerHTML = 'These text in first para (index 0) is:' + element[1].innerHTML
// console.log(element);

// const intro = document.getElementsByClassName('para')
let allPara = document.getElementsByTagName("p")
console.log(allPara[0].textContent);

let greeting = document.getElementById("greet")
// greeting.innerHTML = "Umar GUl"
console.log(greeting.textContent);





