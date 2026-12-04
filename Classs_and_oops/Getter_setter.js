class user{
    constructor(email, password){
        this.email = email;
        this.password = password

    }
     get email(){
        return this._email.toUpperCase()
     }
     set email(value){
        this._email = value.toUpperCase()
     }
    get password(){
        return this._password.toUpperCase()
    }
    set password(value){
        this._password = value.toUpperCase()  
    }
}
const anup = new user("anup@developer.com", "abcd");
console.log(anup.password)
console.log(anup.email)

