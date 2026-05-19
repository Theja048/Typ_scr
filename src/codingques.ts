// const numbers:number = 10;
// if(numbers/3){
//     console.log("fizz")
// }
// else if(numbers/5){
//     console.log("buzz")
// }else if(numbers/3 && numbers/5){
//     console.log("fizzbuzz")
// }else{
//     console.log(numbers)
// }

function fizzbuzz(num:number):number | string{
    if(num % 3 ===0 && num % 5 ===0){
        return "fizzbuzz"
    }else if (num % 3 ===0){
        return "fizz"
    }else if (num % 5 ===0){
        return "buzz"
        
    }else{
        return num
    }

}

for (let i=1; i<=20; i++){
    console.log(fizzbuzz(i))
}

 
// console.log(fizzbuzz(3));
// console.log(fizzbuzz(5));
// console.log(fizzbuzz(15));
// console.log(fizzbuzz(7))


//Write a function that takes an array of numbers and returns the largest number in the array.
function findlargestNumber(numbers:number[]):number{
 let largest:number = numbers[0]!;
  for(let i = 1; i<numbers.length; i++){

    const current:number = largest;
    if(current< largest){
        largest = current
    }
  }
  return largest
}
console.log(`largest number: ${findlargestNumber([8,7,3,4,2,1])}`)


function smallNum(snumbers:number[]):number{
    let smallest:number = snumbers[0]!;

    for(let i =1;i<=snumbers.length;i++){
        const current:number = snumbers[i]!;
        if(current< smallest){
            smallest=current;
        }
    }
    return smallest
}

console.log(`smallest number:${smallNum([3,5,9,7,4])}`)

//Q3. Count Pass / Fail ■
//Given a boolean array of test results, count how many passed and failed.


function countResults(results: boolean[]): void {

    let passCount: number = 0;
    let failCount: number = 0;

    results.forEach((result) => {
        if(result === true) {
            passCount++;
        } else {
            failCount++;
        }
    });

    console.log(`Passed: ${passCount} | Failed: ${failCount}`);
}

countResults([true, false, true, true, false]);



const largArr:number[] = [9,81,7,2,4,5]
let largest = Math.min(...largArr)
console.log(largest)


function countresults(results:boolean[]):void{

    let passcount =0;
    let failcount = 0;

    results.forEach((result) =>{

        if(result===true){
            passcount++
        }else{
            failcount++
        }
    })
    console.log(`passed:${passcount} || failed:${failcount}`)

}
countresults([true,false,true,false,true,true])


//reverse a string

function rev(unname:string) : string | boolean {

    let reverse:string="";

    for(let i=unname.length-1; i>=0;i--){
reverse += unname[i];
    }
        if(reverse===unname){
    console.log(`It is palindrome: ${unname}`)
    return true
}else{
    console.log(`It is not palindrome: ${unname}`)
    
}
 

return reverse

}
console.log(rev("hello"))
console.log(rev("racecar"))


