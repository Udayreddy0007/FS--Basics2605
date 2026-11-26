
// Asynchronous js 

//  console.log("Task1");  // task1  //

//  setTimeout(function(){                 

//      console.log("Task 2 is completed");  

//  },2000);

//   console.log("Task3"); 




// Callback function 


//  function msg(greet){   // 1 function

//           console.log("HELLO"+greet);

//  }
//  function display(value){   // 2 function

//     value("Welcome to Advance JS");
//  }

//   display(msg); 


// callback with setTimeout

// console.log("Start");

// function populateMsg(){

//     console.log("Welcome to  ADV JS");
// }

// setTimeout(populateMsg,5000);

// console.log("end");



// callback using Anonymous function 


//  function calculate(a, b , callback){

//     let result = a + b ; 
//     callback(result);


//  }
//     calculate(10,20, function(value){

//         console.log("Result is" + value);
//     })



// Event Loop 


// console.log("1 -  Start"); // Synchronous

// setTimeout(function(){    // Asynchronous

//       console.log("2- Inside the timeout")
// },10000);

//   console.log("3 - Mid");  // Synchronous

//   function display (){
//     console.log("4 - Display this message");   // Function is called immediately
//   }
//   display(); 

//   console.log("5 - Ended");  // synchronous



//CallBack hell 


// setTimeout(function(){

//     console.log("step1");

//     setTimeout(function(){
//         console.log("Step 2");

//         setTimeout(function(){

//            console.log("Step 3");

//            setTimeout(function(){

//               console.log("Step 4");      // callback hell

//            },2000)
//         },2000)

//     },2000)
// },2000)



// Promises 

// let myPromise = new Promise(function (resolve, reject) {


//     let Success = true;

//     if (Success) {

//         resolve("Operation is successful");
//     }
//     else {

//         reject("Operation is failed");
//     }


// });

// console.log(myPromise);



// If the success is true  the Promise is fulfilled 

// If success is false the promise is rejected



// pending to fulfilled 


//  let p = new Promise((resolve , reject) => {


//        resolve ("Data processed successfully");

//  });
//  console.log(p);




// then method in promise 



// let p = new Promise((resolve ,  reject)=>{  // creating the promise


//     resolve("Placed  an order ");  // call the promise resolve() cuz the operation is successful

// });

// p.then((result)=>{  // then method receives the resolved value 

//        console.log(result);  // finally we can display the value

// });



// Catch  method 

// let p = new Promise((resolve , reject)=>{


//                  reject("Order has been canceled");

// });

// p.then((result)=>{

//     console.log(result);

// })
// .catch((error)=>{

//      console.log(error);

// });


// Finally method 

// let p = new Promise((resolve , reject)=>{


//                  reject("Order has been canceled");

// });

// p.then((result)=>{

//     console.log(result);

// })
// .catch((error)=>{

//      console.log(error);

// })

// .finally(()=>{


//     console.log("Order has  been successfully rejected");

// });



// Promise  chaining 


let inc = new Promise((resolve, reject) => {


    resolve(10);  // 10

});

inc.then((result) => {

    console.log(result); // 10 
 
    return result * 2;   // 20 

})
    .then((result) => {

        console.log(result);   // 20 
        return result * 3;        // 60 
    })

    .then((result) => {  // 60

        console.log(result);   //60
    });