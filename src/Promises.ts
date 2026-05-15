const delay = (ms: number): Promise<void> =>
    new Promise(resolve => setTimeout(resolve, ms));

const NikeShoes = new Promise((resolve, reject) =>{

    const isAvailable = true;

    if(isAvailable){
        resolve("nike shoes are available")

    }else{
        reject("nike shoes are out of stock")
    }

})

// NikeShoes.then(result =>console.log(result)
// ).catch(error => console.log("try again later"))

async function nikeShoeAvailability(){
    console.log("checking the availability of nike shoes...")
    await delay(3000);
    console.log("selected nike shoes...")
    await delay(3000);
    console.log("adding nike shoes to cart...")
    await delay(4000);
    console.log("proceeding to checkout...")
    await delay(5000);
    console.log("order placed successfully!")
}

//nikeShoeAvailability();



async function loginTest(username: string, password: string){
    try{
    console.log("Executing login test...");
    await delay(3000);
    console.log("launching the browser...");
    await delay(2000);
    console.log("opening the website...")
    await delay(3000)
    console.log("click on login button...")
    await delay(3000)
    console.log(`entering username: ${username} and password : ${password}...`)
    if(username !== "admin" || password !== "123"){
       throw new Error("invalid credentials")
        
    }
    await delay(4000)
    console.log("submitting the login form...")
    await delay(3000)
    console.log("verifying the login result...")
    await delay(2000)
    console.log("login test passed!")
    
} catch(error){ console.log(`Error: ${error}`)
}
}


async function runAllTests(): Promise<void> {
    await loginTest("admin", "1243");
    await loginTest("ad1min", "123");
    await loginTest("ad1min", "1243");
    await loginTest("admin", "123");
}
runAllTests();


