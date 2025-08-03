console.log('Hallo kaise hon');
import { addVal, subVal, divideVal, remVal, multVal  } from "./calculator.js";
import { add, subtract, multiply, name  } from "./math.js";
import greet from "./math.js";
import { addTask } from "./todo.js";
import { fetchUser } from "./api.js";
import { save, get } from "./storage.js";
import { logIn } from "./auth.js";

console.log(add(2, 3));
console.log(subtract(8, 3));
console.log(multiply(2, 4));
console.log(name('Umar Gul'));
console.log(greet("Don'n wast your time"));

console.log(addTask('Modules Practice'));

console.log('Result is :',addVal(8, 2));
console.log('Result is :',subVal(8, 2));
console.log('Result is :',multVal(8, 2));
console.log('Result is :',divideVal(8, 2));
console.log('Result is :',remVal(10, 5));


fetchUser().then(user => console.log(user))

save('name', 'Umar Gul ')
console.log(get('name'));

if(logIn('Umar Gul', '1234')){
    console.log('Log in successfull');
    
}
else{
    console.log('Invalid cradential');
    
}

















