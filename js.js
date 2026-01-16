// let url="https://catfact.ninja/fact";
// let url2 = "https://dog.ceo/api/breeds/image/random";
// const url = "https://icanhazdadjoke.com/";
// async function getJokes(){
//     try{
//         const config = {Header:{Accept:"application/json"}};
//         let res = await axios.get(url,config);
//         console.log(res.data);
//     }
//     catch(e){
//         console.log("error:",e);
       
//     }
// }
// // let btn = document.querySelector("button");
// // btn.addEventListener("click",async()=>{
// //     let link = await getImage();
// //     console.log(link);
// //     let img = document.querySelector("#result");
// //     img.setAttribute("src",link);
// // });
// let url="http://universities.hipolabs.com/search?name=";
// let btn=document.querySelector("button");
// btn.addEventListener("click",async()=>{
//     let country = document.querySelector("input").value;
//     console.log(country);
//     let colArr = await getColleges(country);
//     show(colArr);
// });
// function show(colArr){
//     let list = document.querySelector("#list");
//     list.innerText="";
//     for(col of colArr){
//         console.log(col.name);
//         let li = document.createElement("li");
//         li.innerText=col.name;
//         list.appendChild(li);

//     }
// }
// async function getColleges(country){
//     try{
//         let res=await axios.get(url+country);
//         return res.data;
//     }
//     catch(e){
//         console.log("error:",e);
//         return[];
//     }
// }


let url = "http://universities.hipolabs.com/search?name="; 
let btn = document.querySelector("button"); 
btn.addEventListener("click", async () => {     
    let country = document.querySelector("input").value; 
    console.log(country); 
    let colArr = await getColleges(country); 
    show(colArr); 
}); 

function show(colArr) {     
    let list = document.querySelector("#list"); 
    list.innerText = ""; 
    
    // Check if colArr is not empty and iterate
    if (colArr.length > 0) {
        for (let col of colArr) {         
            console.log(col.name, col.state); // Display college name and state
            let li = document.createElement("li");         
            li.innerText = `${col.name} (${col.state || "State not available"})`; // Show state if available
            list.appendChild(li);      
        }
    } else {
        list.innerText = "No colleges found.";
    }
} 

async function getColleges(country) {     
    try {         
        let res = await axios.get(url + country);         
        return res.data.filter(col => col.country === "India"); // Filter colleges in India
    } catch (e) {         
        console.log("error:", e);         
        return [];     
    } 
}






















