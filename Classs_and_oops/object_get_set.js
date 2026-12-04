

const user = {
    _email : 'anup@.com',
    _password : "abc",

    get email(){
        return this._email.toUpperCase()

    },
    set email(value){
        this._email = value;
    }
}
// this is a factory function;
const tea = Object.create(user)
console.log(tea.email);


// es222 private proposal;
