class Person{
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    getInfo() {
        return `Name: ${this.name}, Email: ${this.email}`;
    }
    updateEmail(newEmail) {
        this.email = newEmail;
    }
}
const p1 = new Person('John', 'something@gmail.com');
const p2 = new Person('Maria', 'example@gmail.com');

console.log(p1.getInfo());
p2.updateEmail('maria123@gmail.com');
console.log(p2.getInfo());