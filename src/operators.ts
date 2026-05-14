/*
Practice Task
Create a response code checker
Set actualCode = 200 and expectedCode = 200
Use === to check if they match
Print ✅ or ❌


Create a timeout validator
Set executionTime = 4500 and maxTimeout = 3000
Check if test exceeded timeout
Print warning if exceeded


Create a user access checker
isLoggedIn = true, hasPermission = false
Use && to check if user can access
Use ! to print if permission is missing


Create a status code handler
Test with codes 200, 401, 404, 500
Print appropriate message for each
*/ 

const responseCode:number = 200;
const expectedCode:number = 201;

if(responseCode === expectedCode) {
    console.log("success ✅");
} else {
    console.log("failure ❌");
}


const extecutionTime:number = 4500;
const maxTimeout:number = 3000;

if(extecutionTime > maxTimeout){
    console.log("⚠️ Warning: Test exceeded maximum timeout!");
}else{
    console.log("Test executed within acceptable time.");
}

const isAdmin:boolean = true;
const isloggedIn:boolean =true;
const hasPermission:boolean = false;

// if(isAdmin && isloggedIn && hasPermission){
//     console.log("User has access.");
// } 
// else {
//     console.log("User does not have access.");
// }

if(isAdmin  || hasPermission){
    console.log("User has access.");
} 
else {
    console.log("User does not have access.");
}

// if(isAdmin && isloggedIn && !hasPermission){
//     console.log("User has access.");
// } 
// else {
//     console.log("User does not have access.");
// }


const statusCode:number = 201;

if(statusCode === 200){
    console.log("OK: Request succeeded.");
}
else if (statusCode === 201){
    console.log("Created: Resource created successfully.");
}
else if(statusCode === 401){
    console.log("Unauthorized: Authentication required.");
}
else if(statusCode === 404){
    console.log("Not Found: The requested resource was not found.");
}
else if(statusCode === 500){
    console.log("Internal Server Error: An error occurred on the server.");
}
else {
    console.log("Unknown status code.");
}

const responseCode2:number = 200;

switch(responseCode2){
    case 200:
        console.log("OK: Request succeeded.");
        break;
    case 201:
        console.log("Created: Resource created successfully.");
        break;
    case 401:
        console.log("Unauthorized: Authentication required.");
        break;
    case 404:
        console.log("Not Found: The requested resource was not found.");
        break;
    case 500:
        console.log("Internal Server Error: An error occurred on the server.");
        break;
    default:
        console.log("Unknown status code.");
}