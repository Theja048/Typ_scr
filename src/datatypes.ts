// STRING - text data
const browserName: string = "edge";
const loginURL: string = "https://app.com/login";
const username: string = "testuser@gmail.com";

// NUMBER - numeric data
const timeout: number = 3000;
const retryCount: number = 3;
const port: number = 8080;

// BOOLEAN - true or false only
const isHeadless: boolean = true;
const isLoggedIn: boolean = false;
const testPassed: boolean = true;

console.log(`browser: ${browserName}`);
console.log(`Timeout: ${timeout}ms`);
console.log(`Headless mode: ${isHeadless}`);
console.log(`Test Passed: ${testPassed}`);
