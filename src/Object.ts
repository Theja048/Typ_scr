//object

const user ={
    "uname": "admin",
    "pass": "admin123",
    "isLoggedIn": true
}

console.log(user.uname);
console.log(user.pass);
console.log(user.isLoggedIn);

const details :{
    name:string,
    age:number,
    isAdmin:boolean
} = {
    name:"RG",
    age:26,
    isAdmin:true
}

console.log(details.name)


const testconfig :{
    url:string,
    timeout:number,
    isHeadless:boolean
} = {
    url:"https://app.com",
    timeout:3000,
    isHeadless:true
}
testconfig.timeout = 5000; //can update existing properties of object
// testconfig.env="staging" cant add new properties to object
const {url,timeout,isHeadless} = testconfig; //destructuring assignment
console.log(url);
console.log(timeout);
console.log(isHeadless);
// console.log(testconfig.url);
// console.log(testconfig.timeout);
// console.log(testconfig.isHeadless);


const testcase = {

    testID : "TC001",
    description : "Verify login functionality",
    testcaseName:"loginTest",
    uname:"admin",
    pass:"ad123",
    ispassed:true,
    exectuionTime:2000

}

console.log(`Testcase ID: ${testcase.testID}`);
console.log(`Description: ${testcase.description}`);
console.log(`Testcase Name: ${testcase.testcaseName}`);
console.log(`Username: ${testcase.uname}`);
console.log(`Password: ${testcase.pass}`);
console.log(`Is Passed: ${testcase.ispassed}`);
console.log(`Execution Time: ${testcase.exectuionTime}ms`);

const testsuit = [
    {id:"ts001", name:"Login Tests", passed:true},
    {id:"ts002", name:
"Registration Tests", passed:false},

]
const testresults = [true, false];

testsuit.forEach((suite,index) =>{
    const status = suite.passed ? "pass" : "fail";

    console.log(`Testsuite: ${index+1} - ID: ${suite.id} - name:${suite.name} - status:${status}`)
    
})
let passcount = 0;
testresults.forEach(result =>{
if(result === true)
    passcount++;
   const failurecount = testresults.length - passcount;
  
})
 console.log(`Total passed tests: ${passcount}`);





function objectrec(obj1:Record<string,any>, obj2:Record<string,any>):Record<string,any>{
    return{...obj1,...obj2};
}
    let obj1={a:1,b:2}
    let obj2={c:3,d:4}
const mergObj = objectrec(obj1,obj2)
    console.log(mergObj)








