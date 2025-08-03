// Local Storage
localStorage.setItem(`username`, "Umar Gul Khan")
localStorage.setItem('age', 25)
const userAge = localStorage.getItem('age')
const user = localStorage.getItem(`username`)
console.log(user);
console.log(userAge);

const todo = 'Learn JS Loacal Storage concept'
const todo1 = 'Learn OOPs concept'
localStorage.setItem('Task 1:', todo)
localStorage.setItem('Task 2:', todo1)
const task1 = localStorage.getItem('task')
console.log(task1);


localStorage.removeItem('age')
// localStorage.clear()

// Session Storage
sessionStorage.setItem('Role', 'Software Engineer')
console.log(sessionStorage.getItem('Role'));

sessionStorage.setItem('rollNo', 211151)
const userRole = sessionStorage.getItem('rollNo')
console.log(userRole);

let toDo = 'Learn Sessional Storage'
sessionStorage.setItem('task', toDo)
const task = sessionStorage.getItem('task')

const myInfo = {name: 'Umar Gul', Department: 'Software Engineering', rollno: 211151, age: 25}
localStorage.setItem('myInfo',JSON.stringify(myInfo))
const data = JSON.parse(localStorage.getItem('myInfo'))
console.log(data);

const studentInfo = { name: "Ahmad", address: "Peshawar", gender: "Male"}
localStorage.setItem("student Info", JSON.stringify(studentInfo))
const student = JSON.parse(localStorage.getItem('student Info'))
console.log(student);

// localStorage.removeItem('student Info')





