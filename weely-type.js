"use strict"
 let a=10
 let b='100'
console.log(a)
console.log(typeof b)

let name="john"


console.log("hello "+name.toUpperCase())

let fruits=['apple','banana','mango']
console.log(fruits)
fruits.push('orange')
console.log(fruits)
fruits.pop()
console.log(fruits)

console.log(fruits.length)
// mutale
let str1="Siem reap"
let str2="Cambodia"
let str3=`I love ${str1} in ${str2}`
console.log(str3)
// bigint 
let num=123234324234324234324324324322n;
console.log(num.toLocaleString())

// undefined
let c;
console.log("c :", c);

// number
let d=-1/0;
console.log("d :", d);
let letter='A'/2;
console.log("letter :", letter);
// object 
const person={
    name:"hour",
    age:19,
    gender:"male"

}
for(let output in person){
    console.log(`${output} : ${person[output]}`)
}

let isname=false;


let e=10;
let f=isname+e;
console.log(typeof f);