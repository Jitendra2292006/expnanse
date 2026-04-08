document.addEventListener("DOMContentLoaded",()=>{
const expenseform = document.getElementById("expanse-form");
const expanselist = document.getElementById("expanse-list");
const expensetotalamount = document.getElementById("total-amount");
const expensename = document.getElementById("expense-name");
const expenseamount = document.getElementById("expense-amount");

    let expanse=JSON.parse(localStorage.getItem('expanse')) ||[];
    let totalamount=calculateTotal()
    
    
      expenseform.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = expensename.value.trim();
        const amount = parseFloat(expenseamount.value.trim());


        if (name !== "" && !isNaN(amount) && amount > 0) {
          const newexpense = {
            id: Date.now(),
            name: name,
            amount: amount,
          };
          expanse.push(newexpense);
          saveexpenselocal();
          renderexpense()
          uppdatetotal()


          //clear input
          expensename.value="";
          expenseamount.value="";
        }
      });




    function calculateTotal(){
        return expanse.reduce((sum,expense)=> sum+expense.amount,0)
    }
  function  saveexpenselocal(){
    localStorage.setItem("expanse",JSON.stringify(expanse))
  }
  function uppdatetotal(){
    totalamount= calculateTotal()
   expensetotalamount.textContent=totalamount.toFixed(2)
  }
 expanselist.addEventListener('click',(e)=>{
    if(e.target.tagName === 'BUTTON'){
        const id= parseInt(e.target.getAttribute('data-id'))
        expanse=expanse.filter(expanse=> expanse.id !== id)
        saveexpenselocal()
            renderexpense()
            uppdatetotal()
        
    }
 })

  function renderexpense(){
    expanselist.innerHTML=""
    expanse.forEach(expanse=>{
        const li = document.createElement('li')
        li.innerHTML = `
        ${expanse.name} - $${expanse.amount} <button data-id="${expanse.id}" >Delete</button>
             `;
             expanselist.appendChild(li)
   
    })
  }

    
})