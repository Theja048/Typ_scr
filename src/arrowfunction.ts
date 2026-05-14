//mul
const mul = (a:number, b:number) : number => a*b;
console.log(mul(5,10))

const checkresponse = (statuscode:number) :string =>
    statuscode===200 ? "success" : "fail";
console.log(checkresponse(200))

const bikes = ["yamaha","honda","suzuki","ducati"];

bikes.forEach((bike) =>{
    console.log(`${bike}`)
})