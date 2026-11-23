
// textContent
// let p = document.getElementById('para');
// function change(){
    
//     p.textContent="<b>Welcome to DOM maipulation</b>";
// }

//innerHTML

// let p2 = document.getElementById('para2');

// function changeContent(){
//     p2.innerHTML ="<b>Welcome to DOM using inner HTML property</b>";

// }


//classList.add

// let p2 =document.getElementById('para2');
// function changeContent(){

//     p2.classList.add("style");
// }


//classList.remove


// let p2 = document.getElementById("para2");

// function changeContent(){

//     p2.classList.remove('style');
// }

// classList.toggle()


// let p2 = document.getElementById("para2");
// function changeContent(){
//     p2.classList.toggle("style");
// }


//classList,contains 
//  let p2 = document.getElementById('para2');
//     let res = p2.classList.contains('style');
//     console.log(res);


// style 
  
// let p1 =  document.getElementById('para');
// let p2 = document.getElementById('para2');

// function change(){

//     p1.style.color="rgb(30, 233, 104)";
//     p1.style.backgroundColor="rgb(13,14,14)";
//     p1.style.fontSize ="25px";
// }

// function changeContent(){

//     p2.style.color="rgb(244, 78, 244)";
//     p2.style.backgroundColor="rgb(13,20,15)";
//     p2.style.fontSize="30px";
// }


// createElement

// let newPara = document.createElement('p');
//  newPara.textContent="New paragraph";
//  console.log(newPara);


// let cont = document.getElementById('container');
// let h1= document.createElement("h1");
// h1.textContent="New paragraph";
// cont.append(h1);



// remove

// let p2 = document.getElementById('para2');
// p2.remove();




// Notification key words 


// let msg = "hey your browser is loading";
// alert(msg);


// confirm 


// let msg = "Hey shutdown your laptop";
// console.log(confirm(msg));



// prompt 


// let name =prompt("Hey what's ur name");
// console.log(name);




// Event handling

 // click 


//  let p1 = document.getElementById('p1');
//  let button = document.getElementById('btn');
//  button.addEventListener('click',function(){
 
     
//     p1.textContent ="Click event is occured";

//  });


// Input 



// let disOut = document.getElementById('output');
// let stdName = document.getElementById('name');

// stdName.addEventListener('input',function(){

//      disOut.textContent=stdName.value;
// });



// change 

// let course = document.getElementById('course');
// let res = document.getElementById('res');

// course.addEventListener('change',function(){

//      res.textContent = "The user has selected this " +course.value;

// });



//Submit 


 
// let form = document.getElementById('Regform');

// form.addEventListener('submit',function(event){

//     event.preventDefault();

//     alert("Form is submitted Successfully");
//     // console.log(event.type);
//     console.log(event.target);


// })
