import { expenseDbArray , checkIfToday , getToday } from "./expenseDB.js";

console.log(expenseDbArray); 

function InitializeOutput(){
    document.querySelectorAll(".js-elem-dropdown").forEach( (eachElem, index) => {
    console.log(index); 
    eachElem.addEventListener("click" , function () {
        let allTotalBody = document.querySelectorAll(".total-body") ; 
        let totalbodyElem = allTotalBody[index] ; 

        let btn = this ; 
        totalbodyElem.classList.toggle("hidden-elem");
        if(btn.querySelector(".fa-angle-up")){
            let temp = btn.querySelector(".fa-angle-up") ;
            console.log("its the up one") ; 
            temp.classList.remove("fa-angle-up"); 
            temp.classList.add("fa-angle-down"); 
        } else {
            let temp = btn.querySelector(".fa-angle-down") ;
            console.log("its the down one") ; 
            temp.classList.remove("fa-angle-down"); 
            temp.classList.add("fa-angle-up");
        }
    })
})

document.querySelectorAll(".add-more-btn").forEach( (elem , index) => {
    elem.addEventListener("click" , () => {
        console.log("clicked the 'Add more' elem on screen")
        let addMoreElem = elem ; 
        elem.classList.add("hidden-elem"); 

        let arrAdd = document.querySelectorAll(".add-expense");
        let arrElem = arrAdd[index]; 
        arrElem.classList.remove("hidden-elem"); 

        let arrCancel = document.querySelectorAll(".expense-cancel-btn");
        let arrCanElem = arrCancel[index]; 
        arrCanElem.addEventListener( "click" , () => {
            elem.classList.remove("hidden-elem");
            arrElem.classList.add("hidden-elem");
        })
        let allExpBtn = document.querySelectorAll(".expense-add-btn"); 
        let thisAddBtn = allExpBtn[index]; 
        thisAddBtn.addEventListener("click" , () => {
            console.log("yo this add button is working")
            let infoToAdd = getExpenseValues(arrElem); 
            if(!infoToAdd){
                return ; 
            }
            console.log(infoToAdd + "this is the one to add "); 
            displayNewExpense(infoToAdd , index);
        })
    })
})

function getExpenseValues(elem){
    console.log(elem); 
    let inpItem = elem.querySelector(".inp-item").value; 
    let inpAmount = elem.querySelector(".inp-amount").value; 

    // clearing the values after submitting yo 
    elem.querySelector(".inp-item").value = ""; 
    elem.querySelector(".inp-amount").value = ""; 

     return validateInfo(inpItem , inpAmount); 
}
function validateInfo(inpLabel , inpAmount){
    let validStatus = checkIfValid(inpLabel , inpAmount); 
    if(!validStatus){
        alert("enter real values cuh"); 
        return ; 
    }
    return { inpLabel , inpAmount}; 
}
function displayNewExpense(objToAdd , index){
    expenseDbArray[index].items.push({
        itemName : objToAdd.inpLabel , 
        itemCost : objToAdd.inpAmount
    });

    renderOutExpenses(); 
    saveToLocalStorage(); 
    calculateGrandTotal(); 
}
}

// Testing some shi out here from a long time I never do this displaying it form js so this is just some testing if I still know this shii  . 

function renderOutExpenses() {
    let combined =  ``; 
    expenseDbArray.forEach( (dayObj , index) => {

        // setting which ones you can see and which ones will be covered till opened
        let classString = "fa-angle-up";
        let hideElement = ""; 
        if(index > 0){
            classString = "fa-angle-down"; 
            hideElement = "hidden-elem"; 
        }
        // calculating the total 
        let total = calculateTotalToday(dayObj.items);
        dayObj.total = total;

        // change display name 
        let initialDate = dayObj.date;
        let displayToday = "Today"; 
        if(index == 0){
            if(initialDate == getToday()){
                initialDate = displayToday;
            }
        }

        // making an html element with values to display 
        let singleHtml = 
        `
        <div class="transaction-card-inner">
                                <div class="expense-date">
                                    <div class="js-elem-dropdown">
                                        <i class="fa-solid ${classString}"></i>
                                        <h4>${initialDate}</h4>
                                    </div>

                                    <div>
                                         <h4 class="total-expense">- R ${dayObj.total}</h4>
                                    </div>
                                </div>
                                
                                <hr>
                                <div class="total-body ${hideElement}">
                                    <div class="items-js">
                                        ${displayItemsInner(dayObj.items)}
                                    </div>
                                    <hr>
                                    <div class="add-expense hidden-elem"> <!-- NEW!! trying the add more option-->
                                        <input placeholder="Enter Expense" class="inp-item"> <input placeholder="Amount" class="inp-amount"> 
                                        <div class="add-expense-btn-div">
                                            <button class="expense-add-btn">Add</button> <button class="expense-cancel-btn"><i class="fa-solid fa-xmark"></i></button>
                                        </div>
                                    </div>
                                    <div class="add-more-div">
                                        <a href="#" class="add-more-btn"> 
                                            <i class="fa-solid fa-plus"></i>
                                            <span> Add More</span>
                                        </a>
                                    </div>
                                </div>
                                
        </div>
        `
        combined += singleHtml ; 
    })
    console.log(combined); 
    document.querySelector(".transaction-card").innerHTML = combined;

    InitializeOutput(); 
}
// returns Total amount if its one or more items
function calculateTotalToday(objToTotal){
    if(objToTotal.length == 1){
        let itemCost = parseFloat(objToTotal[0].itemCost) ; 
        console.log(onlyTwoDecimalPlace(itemCost)); 
        return  onlyTwoDecimalPlace(itemCost); 
    }
    let totalCost = 0; 
    objToTotal.forEach( (item) => {
        let costOne = parseFloat(item.itemCost) ;
        totalCost += costOne ;
    }); 
    console.log("this is the total cost " + onlyTwoDecimalPlace(totalCost)); 
    return onlyTwoDecimalPlace(totalCost);
    
}
// returns amount that is 2 decimal place 
function onlyTwoDecimalPlace(numToChange){
    return parseFloat(numToChange).toFixed(2); 
}
// displays an array that is located inside the object and returns 
// the products and the prices in that day 
function displayItemsInner(objToDisplay){
    console.log("Item that wasssssssssss given : " + objToDisplay); 
    let combinedHtml = ``; 
    objToDisplay.forEach( (item ) => {
        let singleHtml = `
         <div >
                    <span>${item.itemName}</span>
                    <span>- ${onlyTwoDecimalPlace(item.itemCost)}</span>
         </div>
        `
        combinedHtml += singleHtml ; 
    })
    console.log(combinedHtml); 
    return combinedHtml ; 
}
// check if I should show the add task for the new day or its already there 
function firstTaskNewDay(){
    let firstExpenseElem = document.querySelector(".add-first-expense"); 

    if( expenseDbArray.length > 0){ // if there is atleast 1 in array
        if(expenseDbArray[0].date === getToday()){  // if first one has an expense today
        firstExpenseElem.classList.add("hidden-elem"); 
        return; 
         }   
    }
    
    firstExpenseElem.classList.remove("hidden-elem"); 
    let btn = document.querySelector(".todays-expense-btn"); 

    btn.addEventListener("click" , () => {
        let itemName = document.querySelector(".label-first-expense").value;
        let itemCost = document.querySelector(".amount-first-expense").value; 
        let validStatus = checkIfValid(itemName , itemCost); 
        console.log(validStatus); 
        if(validStatus){
            
            addNewTaskToDb(itemName, itemCost); 
        }
        else{
            alert("Enter proper values to proceed"); 
        }
    })
}

renderOutExpenses(); 
firstTaskNewDay(); 
calculateGrandTotal(); 

function addNewTaskToDb(label , amount){
    let objNewDay = {
        date : getToday(),
        total : 0 ,
        items : [
            {
                itemName : label , 
                itemCost : amount
            }
        ]
    }
    expenseDbArray.unshift(objNewDay);
    renderOutExpenses(); 
    firstTaskNewDay(); 
    saveToLocalStorage(); 
    calculateGrandTotal(); 
    console.log(expenseDbArray); 

}
function checkIfValid(label , amount){
    let validStatus = true ; 
    if( typeof label !== "string" || label.trim() == ""){
        validStatus = false ;
    }
    if( isNaN(amount) || amount == null || amount == "" ){
        validStatus = false; 
    }
    return validStatus; 
}
function saveToLocalStorage(){
    localStorage.setItem( "expenseDb" , JSON.stringify(expenseDbArray)); 
}
function calculateGrandTotal(){
    let expenseLS = JSON.parse(localStorage.getItem("expenseDb"));
    let grandTotal = 0; 
    if( expenseLS == null || !expenseLS.length > 0  ){
        document.querySelector(".grand-expense-total").innerHTML = `R 0` ;
        return  ; 
    }
    expenseLS.forEach( (obj) => {
        let singleAmount = parseFloat(obj.total) ; 
        grandTotal += singleAmount ;
    });

    document.querySelector(".grand-expense-total").innerHTML = `R ${onlyTwoDecimalPlace(grandTotal)}` ; 
}