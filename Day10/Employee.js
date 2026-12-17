class Employee {
    constructor(id, name, basicSalary) {
        this.id = id;
        this.name = name;
        this.basicSalary = basicSalary;
    }

    calculateSalary() {
        return this.basicSalary;
    }
}

class Manager extends Employee {
    constructor(id, name, basicSalary, incentive) {
        super(id, name, basicSalary);
        this.incentive = incentive;
    }

    calculateSalary() {
        return this.basicSalary + this.incentive;
    }
}

const employee = new Employee(101, "Faraz", 30000);

const manager = new Manager(102, "Arush", 50000, 10000);

console.log("Employee Details");
console.log("ID:", employee.id);
console.log("Name:", employee.name);
console.log("Salary: ₹" + employee.calculateSalary());

console.log("Manager Details");
console.log("ID:", manager.id);
console.log("Name:", manager.name);
console.log("Basic Salary: ₹" + manager.basicSalary);
console.log("Incentive: ₹" + manager.incentive);
console.log("Total Salary: ₹" + manager.calculateSalary());