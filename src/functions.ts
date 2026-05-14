function login(name:string){

    console.log(`hi ${name}, welcome to typescript`)
}
login("admin")
login("rg")


function add(a:number, b:number):number{
    return a+ b;
}

console.log(add(10,10))

//optional parameters
function greet(name:string, greeting:string){
    return `${greeting}, ${name}!`;
}
console.log(greet("Alice", "Hello"))

function greet2(name:string, greeting?:string){
   if(greeting){
       return `${greeting}, ${name}!`;
   }else{
return `hello, ${name}!`;
   }
   
}
console.log(greet2("Alice"))
//default parameters

function mul(x:number, y:number=20 ){
    return x*y
}
console.log(mul(5))

//arrow functions
const divide = (m:number, n:number):number =>  m/n;
console.log(divide(10,2));
