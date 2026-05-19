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


interface TestCase{
    id:number,
    name:string,
    passed:boolean,
    executionTime:number,
    Retrycount?:number,
    SkipReason?:string,
    AssignedTo?:string
}
const TestSuite:TestCase[] = [
    {
        id:101,
        name:'loginTest',
        passed:true,
        executionTime:2000,
        AssignedTo:"rg"

    },
    {
        id:102,
        name:'REGTest',
        passed:true,
        executionTime:1500,
        Retrycount:1,
        AssignedTo:"rg"

    },
    {
        id:103,
        name:'SearchTest',
        passed:true,
        executionTime:3000,
        SkipReason:"Dependent on login test",
        AssignedTo:"rg"

    }
]

TestSuite.forEach((test,index) =>{
    console.log(`Testcase ID: ${index+1}.${test.id} || Name: ${test.name} ||  Execution Time: ${test.executionTime}ms || Retry Count: ${test.Retrycount} || Skip Reason: ${test.SkipReason} || Assigned To: ${test.AssignedTo}`)

})


interface Person{
    firstName:string,
    lastName:string,
    age:number
    greet:()=>void
}

class Organization implements Person{
    firstName:string
    lastName:string
    age:number

    constructor(firstName:string, lastName:string, age:number){
    this.firstName=firstName,
    this.lastName=lastName,
    this.age=age
    }
    greet() {
        console.log(`${this.firstName} || ${this.lastName}`)
    }
}

let o = new Organization("rjj","gh",23);
o.greet();


