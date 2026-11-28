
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


// let inc = new Promise((resolve, reject) => {


//     resolve(10);  // 10

// });

// inc.then((result) => {

//     console.log(result); // 10 

//     return result * 2;   // 20 

// })
//     .then((result) => {

//         console.log(result);   // 20 
//         return result * 3;        // 60 
//     })

//     .then((result) => {  // 60

//         console.log(result);   //60
//     });



// Async keyword 


// async function message(){


//     return "Hey how are you !" ;    //  returning string
// }
// console.log(message());

// We declared a function using async keyword  
// whenever we use  async , JS automatically returns a promise



// using then method in async 


//   async function message(){
//         return "Hey how are you !" ;    //  returning string
//     }
//    message().then(function(result){

//           console.log(result);

//    });



// Using await with a promise 


//    function getData(){


//     return new Promise(function(resolve, reject){


//         setTimeout(function(){

//             resolve("Data is fetched successfully");

//         } , 2000);

//     });

//    }

//    async function disPlayData(){

//         console.log("Fetching data....");

//         let result = await getData();  // after 2 second the data is fetched 

//         console.log(result);

//    }
//     disPlayData();


// getData() -- return a promise 

// The Promise uses setTimeout to stimulate the server response after 2 sec

// we call getData inside the async function 

// await waits for the promise to resolve   

// Once the data is available  the result is stored inside the result variable 

// finally we call the function which display the result 







// -------------- Difference BTW Promise and Async/ Await 



// 1. Using Promise  declaring the above example


//  function getData(){

//     return new Promise(function(resolve , reject){


//         setTimeout(function(){


//             resolve("Data is fetched");

//         } , 4000);


//     });
//  }

//  getData().then(function(result){


//     console.log(result);
//  })
//  .catch(function(error){


//     console.log(error);

//  });



// 2. Using Async and Await 



//  function getData(){

//     return new Promise(function(resolve , reject){


//         setTimeout(function(){


//             resolve("Data is fetched");

//         } , 4000);


//     });
//  }
//  async function displayData(){


//     let result = await getData();
//     console.log(result);
//   }
//   displayData();




// Error Handling Basic try and catch example 


//  try {

//        let div = 10 / 0;

//        console.log(div);
//        let add =10;
//        console.log(add);


//  }
//  catch(error){

//           console.log("An error occured");
//           console.log(error.message);

//  }



// Create a promise that either fulfill or reject  

// Stimulating an API failure 


// function fetchData(){


//   return new Promise(function(resolve , reject){


//     setTimeout(function(){

//           reject("Server connection is failed ..!");
//     } , 4000);
//   });

// }

// async function getData(){


//     try{


//         console.log("Fetching the data.......");
//         let result = await fetchData();
//         console.log(result);
//     }
//     catch(error){

//         console.log("Error --"+ error);
//     }
// }
// getData();



// Throw 


// function checkAge(age) {


//     if (age < 18) {

//         throw new Error("You are not eligible to vote");
//     }

//     return "You are eligible to register";
// }

// try {


//     let result = checkAge(20);
//     console.log(result);
// }
// catch (error) {

//     console.log(error.message);
// }




// finally 


// try {


//    console.log("Execution started");
//     let div = 20 / 5;

//     console.log(div);
// }
// catch(error){

//     console.log("Connection lost.......");
// }
// finally{

//     console.log("The execution is completed");
// }



// JSON Methods 
 

// 1. JSON.parse 


// let usersData = `{"name" : "Uday" , "age":"24"}`;

// let  jsData = JSON.parse(usersData); // JSON string convertion into the JS Object jsData  is a JS object 

//   console.log(jsData.name);   // object properties accessing separately
//   console.log(jsData.age);



  // 2. JSON.Stringfy()



//   let  student ={

//     stdName : "Uday",
//     stdId : "1437R",
//     stdCourse : "FullStack-Development"
//   }

//   let jsonData = JSON.stringify(student);
//   console.log(jsonData);


// Local Storage 


//  localStorage.setItem("userName" , "Uday") ; // Key-Value pairs
// localStorage.removeItem('userName');
// localStorage.clear();



// Session Storage


// sessionStorage.setItem("username","uday");
// let na = sessionStorage.getItem('username');
// console.log(na);
     



// ES6 features 

// optional chaining(?.)


//  let  student ={

//     name:"uday",
//     id : "1437R"
//  };
// console.log(student.email?.city);