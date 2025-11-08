import { quotesArray } from "./quotesDatabase.js";
//Importing from the database 


// javascript code starting 

let generateBtn = document.querySelector(".generateBtn"); 

generateBtn.addEventListener("click" , (e) => {
    e.preventDefault(); 
    console.log("button clicked"); 
    let pickedDay = document.querySelector("#day").value ; 
    console.log(pickedDay); 
    let dayQuotesArr = generateQuote(pickedDay).quotes; 
    console.log(dayQuotesArr); 
    let indexNum = getQuoteFromArr(dayQuotesArr); 

    let QuoteToDisplay = dayQuotesArr[indexNum];
    
    displayQuote(QuoteToDisplay); 
})

function getQuoteFromArr( dayQuotesArr){
    let arrLength = dayQuotesArr.length; 
    console.log(arrLength); 
    let indexNum = genRandomNum(arrLength); 

    return indexNum ;  
}

function generateQuote(dayInput){
   let arrDay =   quotesArray.find( (obj) => {
      if( dayInput === obj.day){
        return obj ; 
      }
   })

   return arrDay ; 
}

function genRandomNum(max){
    let num = Math.random() * max; 
    return Math.floor(num); 
}
function displayQuote(quote){
    document.querySelector(".output-form").innerHTML = quote; 
}