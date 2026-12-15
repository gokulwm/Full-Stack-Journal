function createBankAccount(initialBalance) {
    let balance = initialBalance; // "private" — no direct outside access

    return {
        deposit(amount) {//object method creation can be without function keyword in modern application
            balance += amount;
            console.log(`Deposited ${amount}. New balance: ${balance}`);
        },
        withdraw(amount) {
            if (amount > balance) {
                console.log("Insufficient funds");
                return;
            }
            balance -= amount;
            console.log(`Withdrew ${amount}. New balance: ${balance}`);
        },
        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(100);
account.deposit(50);   // Deposited 50. New balance: 150
account.withdraw(30);  // Withdrew 30. New balance: 120
console.log(account.balance); // undefined — no direct access!
console.log(account.getBalance()); // 120 — only via the exposed method