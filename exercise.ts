// // prb -1

// function formatValue (value : string | number | boolean) : string | number | boolean {
//     if (typeof value === 'string') {
//         return value.toUpperCase()
//     }
//     if (typeof value === 'number') {
//         return value * 10
//     }
//      return !value
   
// }


// // console.log(formatValue("hello"));
// // // HELLO

// // console.log(formatValue(5));
// // // 50

// // console.log(formatValue(true));
// // // false




// //  prb- 2

// function getLength( value: string | number[]): number {
    
//     if (Array.isArray(value) ) {
//         return value.length
//     }
//     return value.length

// }

// // console.log(getLength("typescript"));
// // // 10

// // console.log(getLength([10, 20, 30, 40]));
// // // 4




// //  prb- 3

// class Person {
//     constructor (
//         public name : string ,
//         public age : number
//     ) {}

    
//      getDetails(): string {
//             return `Name: ${this.name}, Age : ${this.age}`
//      }
// }

// const person1 = new Person('John Doe', 30);
// // console.log(person1.getDetails());

// const person2 = new Person('Alice', 25);
// // console.log(person2.getDetails());



// // prb : 4

// type Book = {
//   title: string;
//   rating: number;
// };

// function filterByRating( books: Book[] ): Book[] {

//     return books.filter((book) => book.rating >= 4 ) 

// }

// const books = [
//   { title: "Book A", rating: 4.5 },
//   { title: "Book B", rating: 3.2 },
//   { title: "Book C", rating: 5.0 },
// ];

// // console.log(filterByRating(books));



// // prb - 5

// type User = {
//   id: number;
//   name: string;
//   email: string;
//   isActive: boolean;
// };

// function filterActiveUsers(users: User[]): User[] {
//     return users.filter ((user) => user.isActive === true)
// }

// const users = [
//   { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
//   { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
//   { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
// ];

// // console.log(filterActiveUsers(users));

// prb - 6

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails( book: Book): void {
    
    //    console.log( `Title: ${book.title}, Author:${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes' : 'No'}`)  

      }


const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

printBookDetails(myBook);




// prb -7
/*
function getUniqueValues(
  array1: number[] ,
  array2: number[]
): number[] {
    let arr : number[] = []

    for (let i = 0; i< array1.length; i++) {
        if (!arr.includes(array1[i])) {
            arr.push(array1[i])
        }
    }
        for (let j = 0; j< array2.length; j++) {
        if (!arr.includes(array2[j])) {
            arr.push(array2[j])
        }
    }
    return arr


}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

console.log(getUniqueValues(array1, array2));
*/

function getUniqueValues(
  array1: number[] ,
  array2: number[]
): number[] {
    let arr : number[] = []


    for ( let i = 0; i< array1.length; i++) {
        let found = false

        for ( let a = 0; a< arr.length; a++) {
            if ( arr[a] ===  array1[i] ) {
                found  = true
                break
            }

        }

        if (!found) {  // true
            arr.push (array1[i])
        }

    }


    for ( let i = 0; i< array2.length; i++) {
        let found = false

        for ( let a = 0; a< arr.length; a++) {
            if ( arr[a] ===  array2[i] ) {
                found  = true
                break
            }

        
        }
        if (!found) {
            arr.push (array2[i])
        }

    }
return arr

}


const array1 = [1, 2, 3, 4, 4, 5];
const array2 = [3, 4, 5, 6, 7];

// console.log(getUniqueValues(array1, array2));





// prb - 8

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number ;
}

function calculateTotalPrice( products: Product[]): number {

let totalPrice = 0
    products.forEach ((product) => {

          let price = product.price * product.quantity
          let discount = price * ((product.discount?? 0) / 100)
      
          totalPrice = totalPrice + price - discount
        
    })
    return totalPrice
 
}


const products = [
    { name: "Pen", price: 10, quantity: 2 },
    { name: "Notebook", price: 25, quantity: 3, discount: 10 },
    { name: "Bag", price: 50, quantity: 1, discount: 20 },
];

console.log(calculateTotalPrice(products));


