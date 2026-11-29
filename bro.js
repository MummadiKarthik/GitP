//nullis coealeson

let s=null;
let p=s??"dfault"
console.log(p)

let a=[23,1,4,6,1];
let sa=a.unshift(25);
console.log(a)

let string ="hello mummadi karthik"
for(let i of string){
    console.log(i)
}

let ss={
    name:"karthik",
    id:34,
    roll:23
}
//object properties
 
Object.defineProperties(ss,
    {
        age:{
    value:85,
    enumerable:true,
    configurable:true,
    writable:true
    },
    college:{
        value:true,
        enumerable:true,
        writable:true,
        configurable:true
    }
})
console.log(Object.getOwnPropertyDescriptor(ss,"name"))
console.log(Object.getOwnPropertyDescriptors(ss))
console.log(Object.getOwnPropertyNames(ss))