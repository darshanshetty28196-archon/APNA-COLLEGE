let greet = "hello";//Global Scope
function changeGreet(){
    let greet = "namaste";//Function Scope
    console.log(greet);//Function Scope
    function innerGreet(){
    console.log(greet);//Lexical Scope
    }
    innerGreet();
}
console.log(greet);//Global Scope
changeGreet();
