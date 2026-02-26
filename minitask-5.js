const account = {
    key_id : 123,
    username : "dwiki1",
    password : "bernaddwiki"
}
let password = "okeylahya";
if(password.length >= 5){
    const ubahPassword = {...account, password}
    console.log(ubahPassword)
} else{
    console.log("Password minimal 5 karakter")
}