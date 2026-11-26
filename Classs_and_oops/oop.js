// // Object literal;


// const user = {
//     usernamr : "anup",
//     logincount : 8,
//     signedin : true,

//     getuserDDetails : function(){
//         // console.log("Got user detals from database");
//     //    console.log(`username: ${this.usernamr}`)
//     console.log(this)
//     }

// }
// // console.log(user.signedin)
// // // console.log(user.getuserDDetails())
// // console.log(this)


// const promise1 = new Promise()
// const date = new Date()


// function user(username , logincount, isloggedin){
//     this.username = username
//     this.logincount = logincount
//     this.isloggedin = isloggedin

//     return this
// }

// const user1 = User("Anup", 12, true)

// console.log(userone)


// practice

const username = {
    name : "Anup",
    login : 10,
    signedIn : true,

    getuserdeatils : function(){
        // console.log("Got user deatils from database");
    //     console.log(`username : $ {this.name}`);
    // console.log(this)
 }
}

// console.log(username.login)
// console.log(username.getuserdeatils)
// console.log(username)
// console.log(this)

// constructor function 

// const promise1 = new Promise()
// const date = new Date()


function user(username, logincount, isloogedin){
  this.username= username,
    this.logincount = logincount,
    this.isloogedin = isloogedin
    this.greeting  = function(){
        console.log(this.username)
    }

    return this
}

const user1  = new user("Anup", 12, true)
const user2 = new user("chaiaurcode", 11, false)
console.log(user1.constructor)
// console.log(user2)

