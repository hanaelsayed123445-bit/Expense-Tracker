let titleInput = document.getElementById("title");
let amountInput = document.getElementById("amount");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");
let total = document.getElementById("Total");


let expenses = [];

addBtn.onclick = function() {
    if (titleInput.value === "" || amountInput.value === ""){
        alert("please enter a title and ampunt");
        return;
    }

    let expense = {
        id: Date.now(),
        title: titleInput.value,
        amount: Number(amountInput.value),
        date: new Date().toLocaleDateString(),
    };

    expenses.push(expense);

    renderExpenses();
    titleInput.value = "";
    amountInput.value = "";

};

function renderExpenses() {
    list.innerHTML = "";
    let totalAmount = 0;

    expenses.forEach(expense => {
        totalAmount += expense.amount;

        let li = document.createElement("li")
        li.innerHTML = `
        
        <div class ="expense-details"> 

          <span>${expense.title}</span>
          <br>
            <span>${expense.amount}</span>
            <br>
              <span>${expense.date}</span>
              </div>
              `;


              let delBtn = document.createElement("button");
              delBtn.innerHTML = "Delete";

              delBtn.classList.add("delete-btn")

              delBtn.onclick = function () {
                expenses = expenses.filter(r => r.id !== expense.id);
                renderExpenses();
              };

              li.appendChild(delBtn);
              list.appendChild(li);
    });

    total.innerText = totalAmount;
}


