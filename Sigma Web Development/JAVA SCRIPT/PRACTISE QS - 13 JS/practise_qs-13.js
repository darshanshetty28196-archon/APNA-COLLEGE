for (i=1 ; i<=15 ; i+=2) {
    console.log(i);
}
console.log("backwards");
for (i=15; i>=1; i-=2) {
    console.log(i);
}
for (i=2; i<=10 ; i+=2){
    console.log(i);
}
console.log("backwards");
for (i=10; i>=2 ; i-=2){
    console.log(i);
}
let j=1;
while (j<=10){
    console.log(j);
    j+=2;
}
console.log("backwards");
let k=9;
while (k>=1){
    console.log(k);
    k-=2;
}
let l=2;
while (l<=10){
    console.log(l);
    l+=2;
}
console.log("backwards");
let m=10;
while (m>=1){
    console.log(m);
    m-=2;
}
//Multiplication Table
let n = prompt("write your number");
n = parseInt(n);
for (i=n; i<=n*10; i+=n){
    console.log(i);
}
