// type assertion

let anything: any;
anything = 222;

anything = "jack";

const kgToGMConverter = (
  input: string | number,
): string | number | undefined => {
  if (typeof input === "number") {
    return input * 1000;
  } else if (typeof input === "string") {
    const [value] = input.split(" ");
    return `output: ${Number(value) * 1000}`;
  }
};

const result1 = kgToGMConverter(2) as number;
const result2 = kgToGMConverter("2 kg") as string;

// console.log(result1);
// console.log(result2);

// interface -> works in object like array , object, function

// alias
type User = {
  name: string;
  age: number;
};
type Role = {
  role: "admin" | "user";
};

type UserWithRole = User & Role;

// interface
interface IUser {
  name: string;
  age: number;
}

interface IUserWithRole extends IUser {
  role: "admin" | "user";
}

const user4: IUserWithRole = {
  name: "mr x",
  age: 10,
  role: "admin",
};
const user5: IUser = {
  name: "mr y",
  age: 12,
};

// dynamically generalize

// type GenericArray<value> = Array<value>

type GenericArray<T> = Array<T>;

const team: GenericArray<string> = ["mr x", "mr y", "mr z"];
const roll: GenericArray<number> = [4, 7, 9];
const isEligible: GenericArray<boolean> = [true, false, true];

const userList: GenericArray<{ name: string; age: number }> = [
  {
    name: "mr x",
    age: 22,
  },
  {
    name: "mr y",
    age: 32,
  },
];

// generic with interface

interface Developer<T> {
  name: string;
  device: {
    brand: string;
    model: string;
  };
  watch: T;
}

const userDevs: Developer<{
  heartRate: number;
  stopwatch: boolean;
}> = {
  name: "mr a",
  device: {
    brand: "xiaomi",
    model: "f12",
  },
  watch: {
    heartRate: 200,
    stopwatch: true,
  },
};

// generic with function

const genericFunction = <T>(value: T) => {
  return [value];
};

const arrString = genericFunction("apple");
const arrNumber = genericFunction(100);
const arrObj = genericFunction({
  id: 123,
  name: "alex",
});

const genericTuple = <Y, Z>(param1: Y, param2: Z) => [param1, param2];

const resultX = genericTuple("alex ", false);
const resultY = genericTuple("jack", 22);

const studentCourse = <T>(studentInfo: T) => {
  return {
    course: "next level",
    ...studentInfo,
  };
};

const student1 = {
  id: 12,
  name: "jonson",
  hasPen: true,
};
const student2 = {
  id: 21,
  name: "alex",
  hasCar: true,
};

const output = studentCourse(student2);
// console.log(output);

// constrain - give a strict rules

type student = { id: number; name: string; dof: string }; // must have into input

const studentDetails = <T extends student>(studentInfo: T) => {
  return {
    course: "next level",
    ...studentInfo,
  };
};

const student3 = {
  id: 44,
  name: "alex",
  dof: "2-7-2006",
  hasWatch: true,
};

// console.log(student3);

// keyof : a type operator

type Fruits = {
  apple: string;
  orange: string;
  banana: string;
};

type myFruits1 = "apple" | "orange" | "banana";
type myFruits2 = keyof Fruits;

const myFruits: myFruits2 = "apple";

// keyof constraint with generics

type Man = {
  id: number;
  name: string;
  address: {
    city: string;
  };
};

const man: Man = {
  id: 12,
  name: "jack",
  address: {
    city: "ctg",
  },
};
const jack = {
  id: 12,
  book: "english",
  sports: {
    cricket: "batsman",
  },
};

// const getManInfo = (obj : Man, key : keyof Man ) => {
//   return obj[key]
// }

const getManInfo = <Y>(obj: Y, key: keyof Y) => {
  return obj[key];
};

// const resultA = getManInfo(man, 'type') // error
const resultA = getManInfo(man, "address");
const resultB = getManInfo(jack, "id");
// console.log(resultA);
// console.log(resultB);

// enum - set of fixed string letral to keep a certain place (not recommanded)

// enum UserRoles {
//   admin = 'admin',
//   editor = 'editor',
//   viewer = 'viewer'
// }

// const isRole = (role : UserRoles) => {
//   if (role === UserRoles.admin || role === UserRoles.editor) {
//     return true
//   } return false
// }

// const isPremissable = isRole(UserRoles.admin)

// as const assertion

const UserRoles = {
  admin: "admin",
  editor: "editor",
  viewer: "viewer",
} as const;

var isRole = function (role: (typeof UserRoles)[keyof typeof UserRoles]) {
  if (role === UserRoles.admin || role === UserRoles.editor) {
    return true;
  }
  return false;
};

const isPremissable = isRole(UserRoles.admin);
// console.log(isPremissable);

// conditional

type Vehicle = {
  bike: string;
  car: string;
  ship: string;
};

type checkVehicle<T> = T extends keyof Vehicle ? true : false;

type HasVehicle = checkVehicle<"bike">;

// mapped types

const arrayNums: number[] = [1, 4, 6];
const arrayString: string[] = ["1", "4", "6"];

const mappedNums: string[] = arrayNums.map((num) => num.toString());

// console.log(mappedNums);

// static
type areaOfNum = {
  height: number;
  width: number;
};

type areaOfString = {
  [key in keyof areaOfNum]: string;
};

// daynamic

type area<T> = {
  [key in keyof T]: T[key];
};

const area1: area<{ height: string; width: number }> = {
  height: "60",
  width: 60,
};

// utility types

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  color?: string;
};

type productSummary = Pick<Product, "id" | "name" | "price">;
type productWithoutSummary = Omit<Product, "stock" | "color">;
type ProductWithColor = Required<Product>;
type optionalProduct = Partial<Product>;
type readonlyProduct = Readonly<Product>;
const emptyObj : Record <string, unknown> = {}

const product = {
  id: 21,
  name: "keyboard",
  price: 1200,
  stock: 15,
  color: "white",
};
