function cricket(){
    return new Promise((resolve, reject) => {
        if(true){
            setTimeout(() => {
                resolve("1. Australia")
            }, 5000);
        }
        else{
            reject('Something went wrong')
        }
    })
}
cricket()
.then((response)=>{
    console.log(response);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('2. Newzeleand')
        }, 1000);
    })
})
.then((response) => {
    console.log(response);
    return new Promise((resolve, reject) => {
        
        setTimeout(() => {
            resolve('3. India')
        }, 500);
    })
    
})
.then((response)=> {
    console.log(response);
    return  new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("4. Pakistan")
        }, 1500);
    })
    
})
.then((response)=> {
    console.log(response);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
                    resolve('5. Srilanka')
        }, 2000);
    })
    
})
.then((response) => {
    console.log(response);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('1. England')
        }, 2500);
    })
    
})
.then((response)=> {
    console.log(response);
    
})



// Asynch javaScript

function machineOn(cb) {
    setTimeout(() => {
        console.log('Machine is ON');
        cb(takeWater())
    }, 500);
   
}

function clothes(cb){
    setTimeout(() => {
        console.log('Putting Clothes...');
        cb(washing())
    }, 1000);
}

function takeWater() {
    setTimeout(() => {
        console.log('Machine taking water...');
        
    }, 1500);
}

function washing(cb) {
    setTimeout(() => {
        console.log('Clothes washing...');
        cb(drain())
    }, 1500);
}

function drain(cb) {
    setTimeout(() => {
        console.log('Clothes are draining...');
        cb(dry())
    }, 2000);
}

const dry = (cb) => {
      setTimeout(() => {
        console.log('Clothes are drying...');
        cb(finished())
      }, 2500);
}

const finished = () => {
    setTimeout(() => {
        console.log('Finished...');
        
    }, 3000);
}


machineOn()
clothes()

// takeWater()


