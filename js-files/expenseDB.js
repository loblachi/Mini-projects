export let expenseDbArray = JSON.parse(localStorage.getItem("expenseDb")) ||
 [];

export function checkIfToday(date){
    // get todays date in format 
    let today  = new Date(); 
    let todayFormatted = today.toLocaleDateString(); 
      
    if( date == todayFormatted){
        date = "Today"; 
        
    }

     return date ; 
}
export function getToday(){
    // get todays date in format 
    let today  = new Date(); 
    let todayFormatted = today.toLocaleDateString(); 
     return todayFormatted ; 
}