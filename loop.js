console.log("Print the 1 to 100");
let a;
for(a=1;a<=100;a++){
    console.log("a value:",a);
}

console.log("Print the 100 to 1");
let b;
for(b=100;b>=1;b--){
    console.log("b value:",b);
}

console.log("Print the even numbers:");
let c;
let n=10;
for(c=0;c<=n;c++){
    if(c%2 == 0){
     console.log("enter the c value:",c);
    }
}

console.log("Print the odd numbers:");
let s;
let m=10;
for(s=0;s<=m;s++){
    if(s%2 !== 0){
        console.log("enter the s value:",s);
    }
}

console.log("Print the factorial numbers:");
let r;
let fact=1;
for(r=1;r<=5;r++){
     fact=fact*r;
     console.log("enter the factorial of 5:",fact);
 }


console.log("Print the fibanocci series:");
let a1=0; 
let a2=1; 
let a3;
for(i=1;i<=6;i++){
    console.log(a1);
    a3=a1+a2;
    a1=a2;
    a2=a3;
}
