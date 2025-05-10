//singleton

// object literals
const mysym =Symbol("key")
 const myobj = {
    name: "garvit",
    age: 18,
    email: "garbhit@gmail.com",
   "fullname":"garbhit tyagi",
   [mysym] : "key1"
 }
//  console.log(myobj.age);
//  console.log(myobj["fullname"]);
//  console.log(myobj["email"]);
//  console.log(myobj["name"]);
// Object.freeze(myobj);
 
myobj.greeting = function(){
    console.log("hello js user");

}
myobj.greeting2 = function(){
    console.log(`hey I am ${this.fullname}`)
} 
console.log(myobj.greeting());
console.log(myobj.greeting2());
