// Class in javaScript;
class Person {
    constructor(name, age) {
        this.name = name
        this.age = age
    }
    speak() {
        console.log(`Hi I am  ${this.name}`);

    }

}
const run = new Person('Umar', 25)
run.speak()

class Book {
    constructor(title, price) {
        this.title = title
        this.price = price
    }

    run() {
        console.log(`Our new Book is: ${this.title} and its price is : ${this.price}`);
    }
}
const runs = new Book('Rich Dad & Poor Dad', 2000)
runs.run()


//Encapsulation 
class BankAccount {
    constructor(name, balance) {
        this.name = name
        this.balance = balance;
    }
    showBalance() {
        console.log(`${this.name} Balance: ${this.balance}`);

    }
}

const result = new BankAccount("HBL", 23000000)
result.showBalance()

// Inheritance
console.log('Inheritance...');

class Animal {
    speak(){
        console.log('Animal speacks');
        
    }
}

class Dog extends Animal {
bark(){
    console.log('Dog barks');
    
}
}

class Bird extends Animal {
    fly() {
        console.log('Birds are flying');
        
    }
}
const myBird =  new Bird()

const myDog = new Dog()
myDog.bark()
myDog.speak()
myBird.fly()

// Polymorphism
console.log('Polymorphism...');

class Shap {
    draw(){
        console.log('Drawing a shap');
        
    }
}
class Circle extends Shap() {
    draw() {
        console.log('Drawing a circle');
        
    }
}
class Square extends Shap {
    draw(){
        console.log('Drawing a square');
        
    }
}

const shapes = new Circle()
const square = new Square()
shapes.draw()
square.draw()

class Birds {
    sound(){
        console.log('Birds chirps');
        
    }
}

class Parrot extends Bird {
    sound() {
        console.log('Parrot talks');
        
    }
}

class Cow extends Bird {
    sound() {
        console.log('Cow Cow Cow...');
        
    }
}

const b = new Parrot()
const c = new Cow()
b.sound()
c.sound()

// Abstraction 
class Secret {
    #code = '1234';
    showCode(){
        console.log('The code is ', this.#code);
        
    }
}
const code = new Secret()
code.showCode()



