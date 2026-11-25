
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

   
setTimeout(function(){

    console.log("step1");
    
    setTimeout(function(){
        console.log("Step 2");

        setTimeout(function(){

           console.log("Step 3");

           setTimeout(function(){
 
              console.log("Step 4");      // callback hell
              
           },2000)
        },2000)

    },2000)
},2000)