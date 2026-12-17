class BankAccount {
    constructor(accountNo, holderName, balance) {
        this.accountNo = accountNo;
        this.holderName = holderName;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log(`₹${amount} deposited successfully.`);
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance. Withdrawal not allowed.");
        } else {
            this.balance -= amount;
            console.log(`₹${amount} withdrawn successfully.`);
        }
    }

    displayBalance() {
        console.log("Account No:", this.accountNo);
        console.log("Holder Name:", this.holderName);
        console.log("Balance: ₹" + this.balance);
    }

    static bankInfo() {
        console.log("Bank Name: ABC Bank");
        console.log("Banking Information: Secure and reliable banking services.");
    }
}

const account1 = new BankAccount(101, "Faraz", 10000);
const account2 = new BankAccount(102, "Arush", 5000);

account1.displayBalance();
account2.displayBalance();

account1.deposit(2000);
account1.withdraw(3000);
account1.displayBalance();

account2.deposit(1000);
account2.withdraw(7000); 
account2.displayBalance();

BankAccount.bankInfo();