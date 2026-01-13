const users = JSON.parse(localStorage.getItem("users")) || {};

function save() {
    localStorage.setItem("users", JSON.stringify(users));
}

function addUser() {
    const name = document.getElementById("userName").value;
    if (!name || users[name]) return;
    users[name] = { balance: 0 };
    save();
    updateUI();
}

function updateUI() {
    const list = document.getElementById("balanceList");
    const payer = document.getElementById("payer");

    if (list) {
        list.innerHTML = "";
        for (let u in users) {
            const li = document.createElement("li");
            li.textContent = `${u}: ₹${users[u].balance.toFixed(2)}`;
            li.style.color = users[u].balance >= 0 ? "lightgreen" : "#ff7b7b";
            list.appendChild(li);
        }
    }

    if (payer) {
        payer.innerHTML = "";
        for (let u in users) {
            const option = document.createElement("option");
            option.value = u;
            option.textContent = u;
            payer.appendChild(option);
        }
    }
}

function addExpense() {
    const payer = document.getElementById("payer").value;
    const amount = Number(document.getElementById("amount").value);
    const members = Object.keys(users);
    const share = amount / members.length;

    members.forEach(m => {
        if (m === payer) users[m].balance += amount - share;
        else users[m].balance -= share;
    });

    save();
    updateUI();
}

function simplifyDebts() {
    const debtors = [], creditors = [];
    for (let u in users) {
        if (users[u].balance > 0) creditors.push([u, users[u].balance]);
        else if (users[u].balance < 0) debtors.push([u, -users[u].balance]);
    }

    const list = document.getElementById("settlementList");
    list.innerHTML = "";

    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
        const amt = Math.min(debtors[i][1], creditors[j][1]);
        list.innerHTML += `<li>${debtors[i][0]} pays ₹${amt.toFixed(2)} to ${creditors[j][0]}</li>`;
        debtors[i][1] -= amt;
        creditors[j][1] -= amt;
        if (!debtors[i][1]) i++;
        if (!creditors[j][1]) j++;
    }
}

updateUI();
