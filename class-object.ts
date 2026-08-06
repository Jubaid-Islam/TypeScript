// oop

// object constructor via class

class Parent {
  constructor(
    public name: string, // peramiter
    public speed: number,
    public size: string,
  ) {}

  info(age: number) {
    // console.log(`${this.name} speed is ${this.speed} which age is ${age}`);
  }
}

// inheritance
class Animal extends Parent {
  constructor(name: string, speed: number, size: string) {
    super(name, speed, size);
  }
}

const cat = new Animal("tom", 20, "small");
const mouse = new Animal("jerry", 10, "small");

// console.log(mouse.name)

cat.info(15);

const animal1 = new Animal("tom", 20, "medium");

// type guard

type Alphaneumeric = number | string;

const add = (num1: Alphaneumeric, num2: Alphaneumeric) => {
  if (typeof num1 === "number" && typeof num2 === "number") {
    return num1 + num2;
  }
  return num1.toString() + num2.toString();
};

add(2, 3);
add(2, "3");

// in guard

type NormalUser = {
  name: string;
};

type AdminUser = {
  name: string;
  role: "admin";
};

const getUserInfo = (user: NormalUser | AdminUser) => {
  if ("role" in user) {
    // console.log(`${user.name} role is ${user.role}`);
  } else {
    // console.log(`user name is ${user.name}`);
  }
};

getUserInfo({ name: "alex", role: "admin" });

// instance of type guard or narrowing

class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  getSleep(numOfHours: number) {
    // console.log(`${this.name} everyday sleep ${numOfHours} hours`);
  }
}

class Student extends Person {
  constructor(name: string) {
    super(name);
  }

  doStudy(numOfHours: number) {
    // console.log(`${this.name} everyday read ${numOfHours} hours`);
  }
}
class Teacher extends Person {
  constructor(name: string) {
    super(name);
  }

  takeClass(numOfHours: number) {
    // console.log(`${this.name} everyday take class ${numOfHours} hours`);
  }
}

const isStudent = (user: Person) => {
  return user instanceof Student;
};
const isTeacher = (user: Person) => {
  return user instanceof Teacher;
};

const getUserDetails = (user: Person) => {
  if (isStudent(user)) {
    user.doStudy(10);
  } else if (isTeacher(user)) {
    user.takeClass(4);
  } else {
    user.getSleep(8);
  }
};

const studnet1 = new Student("mr student");
const teacher1 = new Teacher("mr teacher");

getUserDetails(studnet1);

// access modifire

class BankAccount {
  public owner: string;
  private balance: number;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }

  // setter
  set Balance(amount: number) {
    this.balance = amount;
  }

  // getter
  get Balance() {
    return this.balance;
  }
}

const account = new BankAccount("Jubaid", 1000);

// console.log(account.owner);       // success
// console.log(account.Balance);    // success

// console.log(account.balance); // error

account.Balance = 2000;
// console.log(account.Balance);

// static

class Counter {
  static count: number = 0;

  static increment() {
    return (Counter.count = Counter.count + 1);
  }

  static decrement() {
    return (Counter.count = Counter.count - 1);
  }
}

const instance1 = new Counter();
// console.log(Counter.increment());
// console.log(Counter.increment());

const instance2 = new Counter();
// console.log(Counter.increment());
// console.log(Counter.increment());

// polymorphism : duplicate

class Shape {
  getArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  height: number;
  width: number;

  constructor(height: number, width: number) {
    super();
    this.height = height;
    this.width = width;
  }

  getArea(): number {
    return this.height * this.width;
  }
}

const getArea = (param: Shape) => {
  console.log(param.getArea());
};

const shape1 = new Shape();
const shape2 = new Circle(10);
const shape3 = new Rectangle(10, 20);

// getArea(shape1)
// getArea(shape2)
// getArea(shape3)

// abstraction

abstract class Birds {
  abstract makeSound(): void;

  sleep() {
    console.log("sleeping");
  }
}

class Egle extends Birds {
  makeSound() {
    console.log("ewwww");
  }
}
class Falcon extends Birds {
  makeSound() {
    console.log("woo");
  }
}

const egle = new Egle();
const falcon = new Falcon();

// egle.makeSound(); // ewwww!
// egle.sleep(); // sleeping

// falcon.makeSound(); // woo
// falcon.sleep(); // sleeping


// encapsulation

class Gold {
  private balance: number;

  constructor(balance: number) {
    this.balance = balance;
  }

  profit(amount: number) {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  loss(amount: number) {
    if (amount <= this.balance) {
      this.balance -= amount;
    }
  }

  getBalance() {
    return this.balance;
  }
}

const gold = new Gold(1000);

gold.profit(500);
gold.loss(200);

console.log(gold.getBalance()); // 1300





