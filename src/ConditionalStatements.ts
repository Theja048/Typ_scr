
//ternary operator

const score:number = 90;
if(score >= 95){
    console.log("Grade: A")
}else if(score >= 75){
    console.log("Grade: B")

}else{
    console.log("Grade: F")
}




const statusCode:number = 200;

const msg = statusCode ===201 ?"created " :"success"
console.log(msg);



const env:string = "dev"

switch(env){
    case "dev":
        console.log("Running in development environment");
        break;
        case "qa":
            console.log("Running in QA environment");
            break;
        case "prod":
            console.log("Running in production environment");
            break;
            default:
                console.log("Running in staging environment");

}


const loginStatus:boolean = false;

const msg2 = loginStatus ? "Login successful" : "Login failed";
console.log(msg2);


const statusCode1:number = 20;
 const responseTime:number = 1500;
 const maxResponseTime:number = 3000;

 if(statusCode1 ==200){
    if(responseTime <= maxResponseTime){
        console.log("Request successful and response time is acceptable.");
    }else{
        console.log("Request successful but response time is not acceptable.");
    }
 } else if (statusCode1 == 201){
    console.log("Resource created successfully.");   
 }
 else if(statusCode1 == 401){
    console.log("Unauthorized: Authentication required.");
 }
 else{
    console.log(`unexpected status code ${statusCode1}`)
 }




 