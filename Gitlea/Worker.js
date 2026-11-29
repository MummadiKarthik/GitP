 
 let a=new Map([['Name1','Karthik'],['Name2','Preethi'],['Name3','Mounika']]);
 console.log(a)
 
for(let [user,name] of a){
    console.log(user+" : "+name)
}
 
//map propetrties

console.log(a.keys())
console.log(a.values())
console.log(a.entries())
console.log(a.size)
a.set("Name1","Mummadi")
console.log(a)
a.delete("Name1");
console.log(a) 

//debouncing
//delays the execution of a function until a certaun amount of timr has been passed



//decoratot is a function that takes another function as paramter and change the behaviour of the origial function withourt modifying the code

function decorator(fn){
    return function(...args){
        console.log("Before function")
        let p=fn(...args)
        console.log("After function")
        return p;
    }
}
function add(a,b){
    console.log("Sum of two numbers are ",a+b)
}
let sad=decorator(add);
sad(778,1589);
 
// Yes: the returned function is a closure because it retains access to `count`.
function brs(name){
    let count=0;
    return function(){
     count++;
     console.log(count)
    }
}
let ad=brs();
ad()
ad()
ad()

//data prvacy

function createcount(c){
let count=c;
return{
    increment:function(){
     count++;
     console.log(count)
    },
    decrement:function(){
        count--;
        console.log(count)
    }
}
}
let sa=createcount(10);
sa.increment()
sa.decrement()
sa.decrement()
 
//prototypes: prototypes in js belongs to the object. it contains object information as it can have share methods and properties. in js every object hav ethe protype
 let as={
    name:"Poree",
    id:234
 }
 let adaa=Object.create(as);
 console.log(adaa.name)
//function currying
let aad={
    name:"karthik",
    id:24

}
//prootype chain
let bda={
    __proto__:aad,
    college:"MRITS",
    func:function(){
        console.log("Name is "+this.name+" and id  is "+this.id)
    }
}
console.log(bda.__proto__)
console.log(Object.getPrototypeOf(aad))

//prototypal inheritance

function Animal(name,age){
    this.name=name;
    this.age=age;
}
Animal.prototype.shout=function(){
    console.log("Animal is shouting")
}
function Dog(name, age){
    Animal.call(this,name,age)
}

Dog.prototype=Object.create(Animal.prototype)
Dog.prototype.constructor=Dog;
Dog.prototype.bark=function(){
    console.log("Dog is barking")
}
let ani=new Animal("Rex",13);
ani.shout()
let bni=new Dog("Puppy",24);
bni.bark();

// Yes. Each returned function is a closure: it retains access to `a` and `b`.
function kar(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
let ada=kar(7)(78)(15);
console.log(ada)



