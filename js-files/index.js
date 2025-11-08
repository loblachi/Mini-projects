import {quotesArray} from '../js-files/quotesDatabase.js'; 

// console.log(quotesArray); 

// quotesArray.forEach( (item , index) => {
//    // console.log(item , index); 
//    console.log(`${item.day}`); 
//    item.quotes.forEach( (itemInception , index) => {
//     console.log(itemInception)
//    })

// })

// MondayRandomQuoteGen(quotesArray , "Tuesday")
let arrayWords = [ "tomato" , "onion" , "chillies" , "potatoe" , "carrot"] ; 
let arrayNumbers = [2 , 3 , 18 , 4 , 32 , 25 , 5 , 11]; 

// how to use map method in js : 
console.log(joinIntoString(arrayWords)); 
let arry2 = arrayNumbers.map( (item ) => {
   return item + 2 ; 
})
console.log(arry2); 
// how to use the filter method in js : 
let arr3 = arrayNumbers.filter( (item) => {
    if( item >= 5){
        return item ; 
    }
})
console.log(arr3); 
//how to use the find method in js : 
let lookingFor22 = arrayNumbers.find( (item) => {
    if( item == 22){
        return item; 
    }
}); 
console.log(lookingFor22 ? "true" : "false");

//how to use the reduce in js : 
let combined = arrayNumbers.reduce( (acc , item) => {
    return item + acc ; 
}, 0)

console.log(combined); 

//how to use the sort function : 
arrayNumbers.sort( (a , b) => {
    return b - a ; 
})
console.log(arrayNumbers); 
// how to use slice : 
let newArr = arrayNumbers.slice( 0 , 3)
console.log(newArr); 

// how to use includes and indexOf: 
let specialNumber =  25; 
let doesInclude = arrayNumbers.includes(specialNumber); 
doesInclude ?  getIndex(specialNumber , arrayNumbers) : notIncluded(); 

function notIncluded(){
    console.log("Number is not there"); 
}
function getIndex(sN , arrayNumbers){
   let foundNumber = arrayNumbers.indexOf(sN); 
   console.log(`Number is found at index : [${foundNumber}]`); 
}


// console.log(arrayNumbers.splice(0 , 4)); 
// function MondayRandomQuoteGen(quotesArray , todaysDay){
//     quotesArray.forEach( ( quotesArrayItem , index) => {
//         console.log("yo num : "  + index);
//     })
// }
function joinIntoString(arry){
    let joinedString = arry.join("<br>"); 

    document.querySelector(".heading-logo-div").innerHTML = joinedString; 
    
}

