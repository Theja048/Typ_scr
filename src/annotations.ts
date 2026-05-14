const age:number =26;
console.log(age)

const login = (name:string, password:number) => console.log(name, password)
login("admin",1234);

const browser:string="chrome";
const url:string="www.com";
const timeout:number=3000;
const isheadless:boolean=true;
console.log(browser);
console.log(url);
console.log(timeout);
console.log(isheadless);

//union type
let testId:string|number;
testId="TC001";
console.log(testId);
testId=1001;
console.log(testId);

/*Create array of typed test objects
Loop and print full report*/

const testSuite :{
    id:string,
    name:string,
    description:string
}[]= [
    {id:"TC001", name:"Login Test", description:"Verify login functionality"},
    {id:"TC002", name:"search", description:"Verify search functionality"},
]
testSuite.forEach((test,index) =>{
    console.log(`${index+1} TestcaseId:${test.id} || Name:${test.name} || description:${test.description}`)
})

type Environment = "staging" | "dev" | "prod";
type Browser = "chrome" | "edge" | "firefox";

const env:Environment = "staging";
const browserType:Browser = "chrome";

console.log(env)

type Environment1 = "staging" | "dev" | "prod";
type Browser1 = "chrome" | "edge" | "firefox";
type status = "pass" | "fail";

const getUrl = (env1:Environment1) => {
    if(env1 === "staging") return "https://staging.com";
    else if(env1 === "dev") return "https://dev.com";
    return "https://prod.com";
}

const getstatus = (responsestatus:status) => {
if(responsestatus === "pass") return "Test Passed";
else return "Test Failed";
}
console.log(getUrl("staging"))
console.log(getstatus("fail"))