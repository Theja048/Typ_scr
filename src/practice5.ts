/*
1.
Store browser name, base URL, timeout as constants
Store headless mode as boolean
Store list of test environments as string array ["dev", "staging", "production"]
Print all values with proper labels
2.
Create array of 5 test usernames
Create array of 5 passwords
Print total number of users
Print first and last user using index
Add a new user using push
Print all users as numbered list using forEach
3.Create string[] of 5 test case names
Create boolean[] of 5 test results (mix of true/false)
Create number[] of 5 execution times in ms
Print each test like this using forEach
4.Create string[] of browsers: ["Chrome", "Firefox", "Edge", "Safari"]
Create boolean[] of results: [true, true, false, true]
Create number[] of load times: [1200, 1500, 3000, 1100]
Print a full compatibility report like this:
*/

const browserName = "chrome";
const env = "staging";
const headless = true;

const testcases = ["login", "register", "search", "add to cart", "checkout"];
const testresults = [true, false, true, true, false];
const loadtimes = [2000, 3000, 1500, 2500, 4000];

console.log(`Browser: ${browserName}`);
console.log(`Environment: ${env}`);
console.log(`Headless mode: ${headless}`);

testcases.forEach((casename,index) =>{
    const status = testresults[index] ? "✅ Passed" : "❌ Failed";
    console.log(`Testcase:${index+1}.${casename} - Result:${status} - Load time: ${loadtimes[index]}ms`)
})

let passcount = 0;
testresults.forEach(result =>{
    if(result === true)
        passcount++;
})
const failurecount = testresults.length - passcount;
const TestsuiteStatus: string = failurecount === 0 ? "PASSED ✅" : "FAILED ❌";

console.log(`----------------------------------------------------------------`)
console.log(`Total Testcases: ${testcases.length} - passed:${passcount} - failed:${failurecount} - Suite Status: ${TestsuiteStatus}`)