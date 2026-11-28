

const URL = ("https://dogapi.dog/api/v2/breeds?page[number]=1"); 
const bttn = document.getElementById("btn");
const para = document.getElementById('dis');


let getData = async()=>{

    let response = await fetch(URL);  // response is an object  
    console.log(response);   // JSON Object
    let data =  await response.json() // converting to the JS Object we use json method 
    // console.log(data.data[0].attributes);
    let breed = data.data[0].attributes;
    // para.innerText = JSON.stringify(breed , null , 2);
    para.innerText= `Dog name :${breed.name}
    Description: ${breed.description}
    other names : ${breed.other_names}
    Recognised by : ${breed.recognized_by}`;
}

bttn.addEventListener('click',getData);
