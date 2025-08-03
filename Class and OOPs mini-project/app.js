console.log('Mini-project');
class User {
    #password;
    constructor(username, email, password) {
        this.username = username;
        this.email = email;
        this.#password = password
    }


  login(inputPassword) {
    if (inputPassword === this.#password) {
      console.log(`${this.username} logged in successfully.`);
    }
     else {
      console.log(`Incorrect password for ${this.username}.`);
    }
  }



  getInfo() {
    return `User: ${this.username}, Email: ${this.email}`;
  }
}

const user1 = new User('Umar', 'umar12@gmail.con', 1234)
user1.login('1234')
user1.login('1212')
console.log(user1.getInfo());

