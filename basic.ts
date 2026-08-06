// primitive : never, unknown, void
// non primitive : array, object, function

// objects

const user: {
  readonly organization: "microsoft"; // access modifire
  firstName: string;
  middleName?: string;
  lastName: string;
  status: boolean;
} = {
  organization: "microsoft",
  firstName: "Bill",
  lastName: "Gates",
  status: true,
};
// console.log(user);

// function

function addNormal(num1: number, num2: number): number {
  return num1 + num2;
}

const addArrow = (num1: number, num2: number): number => num1 + num2;

addArrow(2, 2);

const person = {
  name: "Elon",
  balance: 500,
  addBalance(input: number): number {
    const totalBalance = this.balance + input;
    return totalBalance;
  },
};

person.addBalance(500);

const arr: number[] = [2, 4, 6];

const squareArr = arr.map((x: number): number => x * x);

// spread operator

const friends = ["alex", "jack", "harry"];
const sclFriends = ["mark", "wood", "hooded"];

friends.push(...sclFriends);

// console.log(friends);

const user1 = { name: "jack", score: "80" };
const otherInfo = { hobby: "books", color: "white" };

const userInfo = { ...user1, ...otherInfo };

// console.log(userInfo);

// rest operator

const sentInvite = (...friends: string[]) => {
  friends.forEach(
    (friend: string) => `sent ${friend}`,
    //  console.log(`sent ${friend}`)
  );
};

sentInvite("jack", "harry", "aris", "troy");

// destructuring

const user2 = {
  id: 1,
  name: {
    firstName: "Joe",
    lastName: "Root",
  },
  color: "blue",
};

const { color } = user2;
const {
  name: { firstName: myName },
} = user2;

// console.log(myName)

const group = ["jack", "harry", "aris", "troy"];

const [, , c] = group;

// console.log(c)

// type alias - reusable data type
// union - or '|'
// intersection - and '&'

type Employee = {
  name: string;
  id: number;
};

type Manager = {
  designation: string;
  teamSize: number;
};

type EmployeeManager = Employee & Manager;

const Alex: EmployeeManager = {
  name: "alex",
  id: 11,
  designation: "frontend",
  teamSize: 5,
};

// ternary operator

const adult = (age: number) => {
  const result = age > 18 ? "adult" : "not adult";
  // console.log(result)
};

adult(19);

// nullish coalescing - only null and undefine

const userTheme = null;

const selecteDTheme = userTheme ?? "light theme";

// console.log(selecteDTheme);

// optional chaining - ?.

// nullable

const getUser = (input: string | null) => {
  if (input) {
    // console.log("from db", input);
  } else {
    // console.log("from all user");
  }
};

getUser(null);

// unknown

const discount = (input: unknown) => {
  if (typeof input === "number") {
    const discountPrice = input * 0.1;
    // console.log(discountPrice);
  } else if (typeof input === "string") {
    const [discountPrice] = input.split(" ");
    // console.log(Number(discountPrice) * 0.1);
  } else {
    // console.log("wrong input");
  }
};

discount(0);
discount("100 tk");
discount(null);

// void

const throwErr = (msg: string): never => {
  throw new Error(msg);
};

try {
  throwErr("error..");
} catch (error) {
  console.log("caught error:", error);
}
