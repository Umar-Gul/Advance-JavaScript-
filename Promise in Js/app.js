const fetchData = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        if(success) {
            resolve("Data Loaded Successfully")
        }
        else {
            reject("Error loadind data")
        }
    }, 1000);
})
fetchData
.then((data) => console.log(data))
.catch((err) => console.log(err))

// Using async/awit in promises
function orderFood() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Food Order Successfully")
        }, 1500);
    })
}
orderFood()
         .then(response => {
            console.log(response);
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve("Food is being prepared")
                }, 1000);
            })
            
         })
         .then(response => {
            console.log(response);
            return new Promise((resolve, reject) => {
               setTimeout(() => {
                 resolve("Food is ready to be served")
                
               }, 1000);
            })
            
         })
         .then(response => {
            console.log(response);
            
         })

         // API Call
         async function getUser(params) {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await response.json()
            console.log("User Data:", data);
            } 
            catch (error) {
                console.log("somethings went wrong", error);
                
            }
            
            
            
         }
            //  getUser()

          async function Data() {
                console.log("1");
                let newPromise = new Promise((resolve, reject) => {
                    
                    setTimeout(() => {
                        console.log(2);
                        resolve()
                        
                    }, 500);
                })
                await newPromise
                console.log("3");
                
                
            }
            Data()
         