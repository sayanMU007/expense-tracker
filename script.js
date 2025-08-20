document.addEventListener("DOMContentLoaded", function() {
   const expenseForm = document.getElementById("expenseForm");
   const expenseList = document.getElementById("expense-list");
   const totalAmount = document.getElementById("total-amount");
   const filterCategory = document.getElementById("filter-category");

       let expenses = [];
       
    expenseForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        const name = document.getElementById("expenseName").value;
        const amount = parseFloat(document.getElementById("expenseAmount").value);
        const category = document.getElementById("expense-category").value;
        const date = document.getElementById("expenseDate").value;
    
        // Check if editing
        const editingId = expenseForm.dataset.editingId;
        if (editingId) {
            // Remove the old expense
            expenses = expenses.filter(expense => expense.id !== parseInt(editingId));
            delete expenseForm.dataset.editingId;
        }
    
        const expense = {
            id: editingId ? parseInt(editingId) : Date.now(),
            name,
            amount,
            category,
            date
        };
        expenses.push(expense);
        displayExpenses(expenses);
        updateTotalAmount();
        expenseForm.reset();
    });

       expenseList.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const id = parseInt(e.target.dataset.id);
            expenses = expenses.filter(expense => expense.id !== id);
            displayExpenses(expenses);
            updateTotalAmount();
        }

        if (e.target.classList.contains("edit-btn")) {
            const id = parseInt(e.target.dataset.id);
            const expense = expenses.find(expense => expense.id === id);
        
            document.getElementById("expenseName").value = expense.name;
            document.getElementById("expenseAmount").value = expense.amount;
            document.getElementById("expense-category").value = expense.category;
            document.getElementById("expenseDate").value = expense.date;
        
            // Store the editing id in the form for later use
            expenseForm.dataset.editingId = id;
        }
    });

    filterCategory.addEventListener("change", (e) => {
        const category = e.target.value;
        if (category === "All") {
            displayExpenses(expenses);
        } else {
            const filteredExpenses = expenses.filter(expense => expense.category === category);
            displayExpenses(filteredExpenses);
        }
    });

    function displayExpenses(expensesArray) {
        expenseList.innerHTML = "";
        expensesArray.forEach(expense => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${expense.name}</td>
                <td>$${expense.amount.toFixed(2)}</td>
                <td>${expense.category}</td>
                <td>${expense.date}</td>
                <td>
                    <button class="edit-btn" data-id="${expense.id}">Edit</button>
                    <button class="delete-btn" data-id="${expense.id}">Delete</button>
                </td>
            `;

            expenseList.appendChild(row);
        });
    }

    function updateTotalAmount() {
        const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        totalAmount.textContent = total.toFixed(2);
    }
});