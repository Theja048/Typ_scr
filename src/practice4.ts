/*Create string[] of browsers: ["Chrome", "Firefox", "Edge", "Safari"]
Create boolean[] of results: [true, true, false, true]
Create number[] of load times: [1200, 1500, 3000, 1100]
Print a full compatibility report like this:
*/
const browsers:string[] = ["Chrome", "Firefox", "Edge", "Safari"];
const results:boolean[] = [true, true, false, true];
const loadtimes:number[] = [1200, 1500, 3000, 1100];

browsers.forEach((browser,index) =>{
    const status = results[index]? "✅ Compatible" : "❌ Not Compatible";
    console.log(`Browser:${index+1} - Result: ${status} - loadtimes: ${loadtimes[index]}ms` )
})