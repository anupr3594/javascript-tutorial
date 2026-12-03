
class user {
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class teacher extends user{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    }
    addcourse(){
        console.log(`A new course was added by ${this.username}`);
    }

}

const chai =  new teacher("chai", "chai@1233", "1234")
chai.logMe()

const masalachai = new user("masalaChai")

masalachai.logMe()

// console.log(chai === masalachai)
// // ham yaha pe check kar rahe ki ye instance hai kya teacher ka;
// console.log(chai instanceof teacher)
