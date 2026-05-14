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

interface user{
    uname:string,
    age:number,
    isAdmin:boolean,
    readonly id:number //optional and readonly property
} let org:user={
    uname:"admin",
    age:26,
    isAdmin:true,
    id:1
}
//org.id=988; //error because id is readonly property
console.log(org.uname);
console.log(org.age);
console.log(org.isAdmin);
console.log(org.id)


interface Employee{
    empID :number,
    empName:string
}

const emp:Employee = {
    empID:101,
    empName:"rg"
}
console.log(emp.empID);
console.log(emp.empName);

interface Testcase{
    testID:string,
    testName:string,
    descritpion:string,
    isPassed:boolean,
    executionTime?:number //optional property
}

const test:Testcase ={
    testID:"TC001",
    testName:"Login Test",
    descritpion:"Verify login functionality",
    isPassed:true,
    //executionTime:2000
}
console.log(`Test ID: ${test.testID}`);
console.log(`Test Name: ${test.testName}`);
console.log(`Description: ${test.descritpion}`);
console.log(`Is Passed: ${test.isPassed}`);
console.log(`Execution Time: ${test.executionTime}`);

interface config{
    url:string,
    timeout:number,
    isHeadless:boolean
}
const testconfig:config = {
    url:"https://app.com",
    timeout:3000,
    isHeadless:true
}

const {url,timeout,isHeadless} = testconfig; //destructuring assignment
console.log(testconfig.url);