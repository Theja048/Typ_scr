const users:string[] = ["Alice", "Bob", "Charlie"];
const password:string[] = ["pass123", "qwerty", "abc123"];
console.log(users.length)
console.log(users[0]);
console.log(users[2]);
users.push("tim")

users.forEach((user,index) =>{
    console.log(`${index+1}.${user}`)
})