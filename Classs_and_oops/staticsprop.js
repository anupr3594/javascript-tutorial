class user {
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME IS ${this.username}`);
    }
    static createId(){
        return `123`
    }
}
const anup = new user("Anup")
// console.log(anup.createId())

class teacher extends user {
    constructor(username, email){
        super(this.username)
        this.email = email
    }
}

const iphone = new teacher("iphone", "i@phone.com")
iphone.logMe()
console.log(iphone.createId())