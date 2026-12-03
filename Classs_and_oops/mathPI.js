 const discripter = Object.getOwnPropertyDescriptor(Math, "PI")

 console.log(discripter)


// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI)

const chai = {
    name: 'ginger chai',
    price : 250,
    isAvailable : true,

    orderchai: function(){
        console.log("chai nhi bani");

    }

}
console.log(Object.getOwnPropertyDescriptor(chai, "name"));

// Object.defineProperties(chai, 'name',{
//     writable: false,
//     enumerable :false

// })
// console.log(Object.getOwnPropertyDescriptor(chai, "name"));
// console.log(chai);

for(let [key, value] of Object.entries(chai)){
    if(typeof value !== 'function'){
    console.log(`${key} : ${value}`);
}
}