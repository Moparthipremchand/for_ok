/*
while
    syn
    installization
    while(condition){
        block of code
        update
    }

*/


// debugger
let value=0
while(value<=10){
    console.log(value)
    value++
}


let v1=10
while(v1>=0){
    console.log(v1)
    v1--
}



/*
do while
    syn
    do{
        block of code
    }while(condition)
*/

let dw=20
do{
    console.log(dw)
    dw--
}while(dw>=0)


/*
for in
    this will be iterate the string objects and arrays

    syn
    for(property in value){
    block of code}


*/
let obj={
    "user":"ram"
}
for(value in obj){
    console.log(value)
}
for(value in obj){
    console.log(obj[value])
}


let str="string"
for(i in str){
    console.log(str[i])
}


let arr=[1,2,3,4,5,6]
for(i in arr){
    console.log(arr[i])
}
/*
for of
    syn
    for(value of array/string){
        block of code
    }

bildin object methods
    object.entries
    object.keys
    object.values
    object.freeze
    object.seal
*/
let a="vikram"
let a2=""
for (value of a){
    // console.log(value)
    a2+=value
}
console.log(a2)


// let o={
//     "name":"ramaman"
// }
// for(v of o){
//     console.log(v)
// }


let p=[{
    "name":"ramaman"
}]

let p2={
    "name":"ramaman",
    "age":23
}
console.log(Object.entries(p2))
console.log(Object.keys(p2))
console.log(Object.values(p2))


for (b of Object.entries(p2)){
    console.log(b)
}

for (b of Object.entries(p2)){
    console.log(b[0])
}

for (b of Object.entries(p2)){
    console.log(b[1])
}

for (b of Object.keys(p2)){
    console.log(b)
}

for (b of Object.keys(p2)){
    console.log(b[0])
}

for (b of Object.keys(p2)){
    console.log(b[1])
}


for (b of Object.values(p2)){
    console.log(b)
}

for (b of Object.values(p2)){
    console.log(b[0])
}

for (b of Object.values(p2)){
    console.log(b[1])
}



let task=[1,2,3,4,5,6,7,8,9]
let n=0
for(i in task){
    n++
}
console.log(n-1)
console.log(task.length)