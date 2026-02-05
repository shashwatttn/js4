// 1)
//  const obj = {
//   a: "foo",
//   b: function () {
//     console.log(this.a);
//   },
// };

// const c = obj.b;

// obj.b(); // "foo"
// c(); // undefined or error depending on strict mode
// Explanation:
// When obj.b() is called, 'this' refers to 'obj', so this.a is "foo".
// When c() is called, 'this' is undefined (in strict mode) or the global object (in non-strict mode), so this.a is undefined.
// Hence, the outputs are "foo" and undefined respectively.

// To fix the code so that both calls output "foo", we can bind the function to the object:

// const fixedC = obj.b.bind(obj);
// fixedC(); // Now this will also output "foo"


// 2) output of below

// [...'Lydia'];  //["L", "y", "d", "i", "a"]

// Explanation:
// The spread operator (...) when used on a string 
// splits the string into its individual characters 
// and returns them as an array.
// Therefore, [...'Lydia'] results in the array ["L", "y", "d", "i", "a"].

// 3) 
// let user={ name:"Piyush", age:24 }

// const {name}= user;

// console.log(name);

// const { name: myName } = { name: 'Lydia' };

// console.log(name); //undefined
// Explanation:
// In the first destructuring assignment,
// we extract the 'name' property from the 'user' object 
// and assign it to a new constant called 'name'. 
// Therefore, console.log(name) outputs "Piyush".

// 4)
// console.log({a:1} == {a:1});
// console.log({a:1} === {a:1});

// false
// false

// Explanation:
// In JavaScript, objects are compared by reference,not by value.
// Even though both objects have the same properties and values,
// they are different instances in memory.
// Therefore, both comparisons return false.

// 5)
// let person = { name: 'Lydia' };
// const members = [person];
// person = null;

// console.log(members);

// Solution
// [{ name: "Lydia" }]

// Explanation:
// Initially, 'person' references an object { name: 'Lydia' }.
// When we push 'person' into the 'members' array,
// the array now contains a reference to that object.
// Setting 'person' to null does not affect the object in the 'members' array.
// Therefore, when we log 'members', it still contains the original object.

