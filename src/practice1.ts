const browserName:string = "edge";
const headles:boolean = true;
const timeout:number = 3000;
const env:string[] = ["dev", "qa", "prod"];

console.log(`Browser: ${browserName}`);
console.log(`Headless mode: ${headles}`);
console.log(`Timeout: ${timeout}ms`);
console.log(`Environments: ${env}`); 
//"--console.log(`Environments: ${env.join(", ")}`);"