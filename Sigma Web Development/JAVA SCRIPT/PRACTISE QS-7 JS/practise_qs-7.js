let str = "apple" ;
if( (str[0] === 'a') && (str.length > 3 ) ){
    console.log("It is a good string.")
} else {
    console.log("It is a not good string.")
}
/* Q. Predict the output of the following code:
if ( (num%3 === 0) && ((num+1 ===15) || (num-1 === 11))){
           console.log("safe")
} else{
           console.log("unsafe")
    } */
let num = 12;
 if ( (num%3 === 0) && ( (num+1 === 15) || (num-1 === 11) ) ){
           console.log("safe")
} else{
           console.log("unsafe")
}      