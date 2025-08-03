import { capitalize } from "./modules/utils.js";
import { add } from "./modules/math.js";
import { save, get } from "./storage.js";
import { fetchUsers } from "./modules/api.js";
import { login } from "./modules/auth.js";

console.log('Capitalize :', capitalize('gul khan'));

console.log('Added Value: ', add(12, 8));
 
save('age', 25)
console.log('Store Age ;', get("age"));

fetchUsers().then(users => console.log(users))

if(login('Umar', '22')){
    console.log('Login a successfully');
    
}
else{
    console.log('Invalid user name or password');
    
}


