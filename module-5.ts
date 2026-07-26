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


const arr : number [] = [2, 4, 6]

const squareArr = arr.map ( (x: number): number => x * x )