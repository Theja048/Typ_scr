/*Create string[] of 5 test case names
Create boolean[] of 5 test results (mix of true/false)
Create number[] of 5 execution times in ms
Print each test like this using forEach:
*/

const testcase:string[] = ["login","register","search","add to cart","checkout"];
const testresult:boolean[] = [true, false, true, true, false];
const executiontime:number[] = [2000, 3000, 1500, 2500, 4000];

testcase.forEach((casename,index) =>{
 const status = testresult[index] ? "✅ Passed" : "❌ Failed";
    console.log(`Testcase:${index+1}. ${casename} - Result: ${status} - Execution time: ${executiontime[index]}ms`);
})