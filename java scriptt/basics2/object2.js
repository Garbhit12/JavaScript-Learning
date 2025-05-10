//const tinderuser = new Object() //singleton obeject

const tinderuser = {}

tinderuser.id = "11232wer"
tinderuser.name = "garbhit tyagi"
tinderuser.loggin = "true"
tinderuser.screentime = "4hrs"

// console.log(tinderuser);

const regularuser = {
    email : "aqsdsdfghrt@gmail.com",
    fullname: {
        firstname:"Garvit",
        lastname: "Tyagi"

    }

}
// console.log(regularuser);

const obj1 = {1:"a" ,2:"b"}
const obj2 = {3:"c" , 4:"d"}

// const obj3 = {obj1,obj2}
// const obj3 = Object.assign({} ,obj1,obj2) 
const obj3 = {...obj1,...obj2}
// console.log(obj3);
 const course = {
    name : "JS in hindi",
    fees : "free",
    courseinstructor : "hitesh"

 }
//  course.courseinstructor;
// const {courseinstructor}= course;
const {courseinstructor:instructor}= course;
console.log(instructor);

//+++++++++++++API"S+++++++++++++++++++//

