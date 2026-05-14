//without typescript
const browsers = ['chrome', 'edge', 'firefox'];
console.log(browsers[0])

//with typescript
const browsers1:string[] = ['chrome', 'edge', 'firefox'];
console.log(browsers1.length);
browsers1.push('safari');
browsers1.pop();
console.log(browsers1);

browsers1.forEach((browser,index) => {
  //console.log(`${index+1}.${browser}`);
  console.log(browsers1.join(","));
});

//types 
//number, string, boolean
const timeouts:number[] = [1000, 2000, 3000];
console.log(timeouts[2]);
console.log(timeouts[3]);

const teststatus: boolean[] = [true, false, true];
console.log(teststatus[0]);