
for(let i =0; i<=10; i++){
console.log(`Test run : ${i} Starting...`)
}


const fruits:string[] = ["apple","banana","orange","apple","banana","orange"];
fruits.forEach(( fruit,index)=>{
    console.log(`${index+1} ${fruit}`)
})


const testSuite = [
    { id: "TC001", name: "Login Test", passed: true, time: 1200 },
    { id: "TC002", name: "Search Test", passed: false, time: 3000 },
    { id: "TC003", name: "Checkout Test", passed: true, time: 2500 },
    { id: "TC004", name: "Logout Test", passed: true, time: 800 }
];

let passcount = 0;

testSuite.forEach((test) =>{
    const status = test.passed ? "pass" : "fail";
    if(test.passed) passcount++;
    console.log(`Testcase ID: ${test.id} || Name: ${test.name} || Status: ${status} || Execution Time: ${test.time}ms`)
})

const failurecount = testSuite.length -passcount;
console.log(`Total Testcases: ${testSuite.length} || passed : ${passcount} || failed : ${failurecount}`)

let attempt:number =0;
let maxAttempts:number =5;
let testPassed:boolean = false;

while(attempt <maxAttempts && !testPassed){
    attempt++;
    console.log(`Attempt ${attempt}: Running test...`);
    if(attempt === 5){
        testPassed = true;
    }
}
if(testPassed){
    console.log(`Test passed after ${attempt} attempts.`)
}else{
    console.log(`Test failed after ${maxAttempts} attempts.`)
}