// Task 1: Employee Salary Management
// Concepts: Array, Object, filter(), find(), reduce(), map()
// Create an employee database:
// [
//  {id:1,name:"Rahul",salary:25000},
//  {id:2,name:"Kavin",salary:50000},
//  {id:3,name:"John",salary:75000}
// ]
// Requirements:
// •    Find employees whose salary is above ₹40,000.
// •    Find the first employee whose salary is above ₹60,000.
// •    Calculate total company salary expense.
// •    Create a new array containing only employee names.
 
const employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 50000 },
    { id: 3, name: "John", salary: 75000 }
];
 

const highSalaryEmployees = employees.filter(emp => emp.salary > 40000);
console.log("Employees with salary above ₹40,000:");
console.log(highSalaryEmployees);
 

const firstEmployeeAbove60k = employees.find(emp => emp.salary > 60000);
console.log("\nFirst employee with salary above ₹60,000:");
console.log(firstEmployeeAbove60k);
 

const totalSalaryExpense = employees.reduce((total, emp) => total + emp.salary, 0);
console.log("\nTotal Company Salary Expense: ₹" + totalSalaryExpense);
 

const employeeNames = employees.map(emp => emp.name);
console.log("\nEmployee Names:");
console.log(employeeNames);
 
// output:
// Employees with salary above ₹40,000:
// [
//  { id: 2, name: 'Kavin', salary: 50000 },
//  { id: 3, name: 'John', salary: 75000 }
// ]
// First employee with salary above ₹60,000:
// { id: 3, name: 'John', salary: 75000 }
// Total Company Salary Expense: ₹150000
// Employee Names:
// [ 'Rahul', 'Kavin', 'John' ]
 
// ----------------------------------------------------------------------------------------//
 
// Task 2: College Admission Form
// Concepts: Function, If-Else, Object
// Take:
// •    Name
// •    Age
// •    Percentage
// Requirements:
// •    Check eligibility.
// •    Age must be 18+.
// •    Percentage must be 60+.
// •    Return admission status.
 
function checkAdmission(name, age, percentage) {
    const student = {
        name,
        age,
        percentage
    };
 
    let status;
 
    if (student.age >= 18 && student.percentage >= 60) {
        status = "Admission Approved";
    } else {
        status = "Admission Rejected";
    }
 
    return {
        ...student,
        status
    };
}
 
const result = checkAdmission("Rahul", 19, 75);
console.log("Name:", result.name);
console.log("Age:", result.age);
console.log("Percentage:", result.percentage);
console.log("Admission Status:", result.status);
 
// output:
// Name: Rahul
// Age: 19
// Percentage: 75
// Admission Status: Admission Approved
 
//-----------------------------------------------------------------------------------//
 
// Task 3: E-Commerce Cart
// Concepts: Array Methods, reduce(), Object
// Cart:
// [
// {product:"Shoes",price:2000,qty:2},
// {product:"Watch",price:1500,qty:1},
// {product:"Bag",price:1000,qty:3}
// ]
// Requirements:
// •    Calculate total bill.
// •    Find the most expensive product.
// •    Display all product names.
 
 
const cart = [
    { product: "Shoes", price: 2000, qty: 2 },
    { product: "Watch", price: 1500, qty: 1 },
    { product: "Bag", price: 1000, qty: 3 }
];
 

const totalBill = cart.reduce((total, item) => {
    return total + (item.price * item.qty);
}, 0);
 
console.log("Total Bill: ₹" + totalBill);
 

const mostExpensiveProduct = cart.reduce((max, item) => {
    return item.price > max.price ? item : max;
});
 
console.log("Most Expensive Product:");
console.log(mostExpensiveProduct);
 

const productNames = cart.map(item => item.product);
 
console.log("Product Names:");
console.log(productNames);
 
// output:
// Total Bill: ₹8500
// Most Expensive Product:
// { product: 'Shoes', price: 2000, qty: 2 }
// Product Names:
// [ 'Shoes', 'Watch', 'Bag' ]
 
//------------------------------------------------------------------------------------//
 
// Task 4: Traffic Fine System
// Concepts: Switch Case
// Inputs:
// •    red
// •    yellow
// •    green
// Requirements:
// •    Display corresponding action.
// •    Add fine amount for rule violations.
 

let signal = "red";
let fine = 0;
 
switch (signal) {
    case "red":
        console.log("Stop! Do not move.");
        fine = 1000; // Fine for violating red signal
        break;
 
    case "yellow":
        console.log("Slow down and get ready to stop.");
        fine = 500; // Fine for violating yellow signal
        break;
 
    case "green":
        console.log("Go! You can proceed.");
        fine = 0; // No fine
        break;
 
    default:
        console.log("Invalid signal.");
        fine = 0;
}
 
console.log("Fine Amount: ₹" + fine);
 
// output:
// signal = "red";
// Stop! Do not move.
// Fine Amount: ₹1000
// signal = "yellow";
// Slow down and get ready to stop.
// Fine Amount: ₹500
// signal = "green";
// Go! You can proceed.
// Fine Amount: ₹0
 
//-------------------------------------------------------------------------//
 
// Task 5: Student Result Processing
// Concepts: Array, Object, filter(), map()
// Students:
// [
// {name:"A",mark:95},
// {name:"B",mark:45},
// {name:"C",mark:80},
// {name:"D",mark:30}
// ]
// Requirements:
// •    Find passed students.
// •    Find failed students.
// •    Create grade list.
 
const students = [
    { name: "A", mark: 95 },
    { name: "B", mark: 45 },
    { name: "C", mark: 80 },
    { name: "D", mark: 30 }
];
 
const passedStudents = students.filter(student => student.mark >= 50);
 
console.log("Passed Students:");
console.log(passedStudents);
 
const failedStudents = students.filter(student => student.mark < 50);
 
console.log("\nFailed Students:");
console.log(failedStudents);
 
const gradeList = students.map(student => {
    let grade;
 
    if (student.mark >= 90) {
        grade = "A";
    } else if (student.mark >= 75) {
        grade = "B";
    } else if (student.mark >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }
 
    return {
        name: student.name,
        mark: student.mark,
        grade: grade
    };
});
 
console.log("\nGrade List:");
console.log(gradeList);
 
// output:
// Passed Students:
// [
// { name: 'A', mark: 95 },
// { name: 'C', mark: 80 }
// ]
 
// Failed Students:
// [
//  { name: 'B', mark: 45 },
//  { name: 'D', mark: 30 }
// ]
 
// Grade List:
// [
//  { name: 'A', mark: 95, grade: 'A' },
//  { name: 'B', mark: 45, grade: 'Fail' },
//  { name: 'C', mark: 80, grade: 'B' },
//  { name: 'D', mark: 30, grade: 'Fail' }
// ]
 
//---------------------------------------------------------------------------//
 
// Task 6: Online Food Delivery
// Concepts: Function, Rest Operator
// Create order function:
// placeOrder(customerName,...items)
// Requirements:
// •    Display customer name.
// •    Display ordered items.
// •    Calculate item count.
 
function placeOrder(customerName, ...items) {
    console.log("Customer Name:", customerName);
    console.log("Ordered Items:", items);
    console.log("Total Item Count:", items.length);
}
 
placeOrder(
    "Rahul",
    "Pizza",
    "Burger",
    "French Fries",
    "Coke"
);
 
// output:
// Customer Name: Rahul
// Ordered Items: [ 'Pizza', 'Burger', 'French Fries', 'Coke' ]
// Total Item Count: 4
 
//----------------------------------------------------------------------------//
 
// Task 7: Bank Account System
// Concepts: Function, Return
// Functions:
// •    deposit()
// •    withdraw()
// •    checkBalance()
// Requirements:
// •    Maintain account balance.
// •    Return updated balance after every transaction
 
 
let balance = 10000;
 
function deposit(amount) {
    balance += amount;
    return balance;
}
 
function withdraw(amount) {
    if (amount <= balance) {
        balance -= amount;
        return balance;
    } else {
        return "Insufficient Balance";
    }
}
 
function checkBalance() {
    return balance;
}
 
console.log("Current Balance: ₹" + checkBalance());
 
console.log("After Deposit ₹2000: ₹" + deposit(2000));
 
console.log("After Withdraw ₹3000: ₹" + withdraw(3000));
 
console.log("Current Balance: ₹" + checkBalance());
 
// output:
// Current Balance: ₹10000
// After Deposit ₹2000: ₹12000
// After Withdraw ₹3000: ₹9000
// Current Balance: ₹9000
 
//----------------------------------------------------------------------//
 
// Task 8: Movie Ticket Booking
// Concepts: Loop, Array
// Requirements:
// •    Store booked seats.
// •    Check seat availability.
// •    Print all booked seats.
 
 
let bookedSeats = ["A1", "A3", "B2"];
 
 
function checkSeat(seatNumber) {
    let isBooked = false;
 
    for (let seat of bookedSeats) {
        if (seat === seatNumber) {
            isBooked = true;
            break;
        }
    }
 
    if (isBooked) {
        console.log(seatNumber + " is already booked.");
    } else {
        console.log(seatNumber + " is available.");
    }
}
 
function bookSeat(seatNumber) {
    if (!bookedSeats.includes(seatNumber)) {
        bookedSeats.push(seatNumber);
        console.log(seatNumber + " booked successfully.");
    } else {
        console.log(seatNumber + " is already booked.");
    }
}
 
checkSeat("A1");
checkSeat("A2");
bookSeat("A2");
 
console.log("\nBooked Seats:");
for (let seat of bookedSeats) {
    console.log(seat);
}
 
// output:
// A1 is already booked.
// A2 is available.
// A2 booked successfully.
// Booked Seats:
// A1
// A3
// B2
// A2
 
// -----------------------------------------------------------------//
 
 
let username = "Rahul123";
let password = "mypassword";
let email = "rahul@gmail.com";
 
 
if (username.includes(" ")) {
    console.log("Invalid Username: Username should not contain spaces.");
} else {
    console.log("Username is valid.");
}
 
 
if (password.length >= 8) {
    console.log("Password is valid.");
} else {
    console.log("Invalid Password: Minimum 8 characters required.");
}
 
 
if (email.includes("@")) {
    console.log("Email is valid.");
} else {
    console.log("Invalid Email: Email must contain '@'.");
}
 
// output:
// Login Validation Successful
 
//-----------------------------------------------------------------------//
 
// Task 10: Product API Dashboard
// Concepts: fetch(), Promise, forEach()
// API:
// https://fakestoreapi.com/products
// Requirements:
// •    Fetch products.
// •    Display product titles.
// •    Find products above ₹1000.
// •    Count total products.
 
 
fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
 
       
        console.log("Product Titles:");
        products.forEach(product => {
            console.log(product.title);
        });
 
   
        const expensiveProducts = products.filter(product => product.price > 1000);
 
        console.log("\nProducts Above ₹1000:");
        console.log(expensiveProducts);
 
   
        console.log("\nTotal Products:", products.length);
 
    })
    .catch(error => {
        console.log("Error Fetching Data:", error);
    });
 
    // output:
    // Product Titles:
    // Fjallraven Backpack
    // Mens Casual Premium T-Shirts
    // Mens Cotton Jacket
    // ...
    // ...
 
    // Products Above ₹1000:
    // [ ... ]
 
    // Total Products: 20
 
//---------------------------------------------------------------------------//
 
// Task 11: Birthday Day Finder
// Concepts: Date Object
// Requirements:
// •    User enters DOB.
// •    Display:
// o    Day
// o    Month
// o    Year
// o    Weekday Name
 
 
let dob = "2002-08-15";
let birthDate = new Date(dob);
let day = birthDate.getDate();
let month = birthDate.getMonth() + 1; // Month starts from 0
let year = birthDate.getFullYear();
 
 
let weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];
 
let weekdayName = weekdays[birthDate.getDay()];
 
 
console.log("Date of Birth:", dob);
console.log("Day:", day);
console.log("Month:", month);
console.log("Year:", year);
console.log("Weekday:", weekdayName);
 
// output:
// {
//  day: 15,
//  month: 8,
//  year: 2002,
//  weekday: "Thursday"
//  }
 
 
//-------------------------------------------------------------------------------//
 
// Task 12: Netflix Subscription System
// Concepts: Ternary Operator
// Requirements:
// •    User enters plan.
// •    Show:
// o    Mobile
// o    Basic
// o    Standard
// o    Premium
// Display plan benefits using ternary operators.
 
 
let plan = "Premium";
let benefit =
    plan === "Mobile"
        ? "Watch on 1 Mobile Device"
        : plan === "Basic"
        ? "Watch on 1 Screen in HD"
        : plan === "Standard"
        ? "Watch on 2 Screens in Full HD"
        : plan === "Premium"
        ? "Watch on 4 Screens in Ultra HD"
        : "Invalid Plan";
 
console.log("Selected Plan:", plan);
console.log("Benefit:", benefit);
 
// output:
// Selected Plan: Premium
// Benefit: Watch on 4 Screens in Ultra HD
 
function getPlanBenefits(plan) {
    return plan === "Mobile"
        ? "Watch on 1 Mobile Device"
        : plan === "Basic"
        ? "Watch on 1 Screen in HD"
        : plan === "Standard"
        ? "Watch on 2 Screens in Full HD"
        : plan === "Premium"
        ? "Watch on 4 Screens in Ultra HD"
        : "Invalid Plan";
}
 
let userPlan = "Standard";
 
console.log("Plan:", userPlan);
console.log("Benefit:", getPlanBenefits(userPlan));
 
// output:
// Plan: Standard
// Benefit: Watch on 2 Screens in Full HD
 
//---------------------------------------------------------------------------//
 
// Task 13: Hospital Patient Management
// Concepts: Array of Objects, filter(), find()
// Requirements:
// •    Find critical patients.
// •    Find patient by ID.
// •    Count total patients.
 
 
const patients = [
    { id: 1, name: "Rahul", condition: "Stable" },
    { id: 2, name: "Kavin", condition: "Critical" },
    { id: 3, name: "John", condition: "Stable" },
    { id: 4, name: "David", condition: "Critical" }
];
 
 
const criticalPatients = patients.filter(
    patient => patient.condition === "Critical"
);
 
console.log("Critical Patients:");
console.log(criticalPatients);
 
 
const patientId = 2;
const patient = patients.find(
    patient => patient.id === patientId
);
 
console.log("\nPatient Details:");
console.log(patient);
 
 
const totalPatients = patients.length;
 
console.log("\nTotal Patients:", totalPatients);
 
// output:
// Critical Patients:
// [
//  { id: 2, name: 'Kavin', condition: 'Critical' },
//  { id: 4, name: 'David', condition: 'Critical' }
// ]
 
// Patient Details:
// { id: 2, name: 'Kavin', condition: 'Critical' }
 
// Total Patients: 4
 
//----------------------------------------------------------------------//
 
// Task 14: Inventory Management System
// Concepts: Destructuring, Spread Operator
// Requirements:
// •    Merge two inventory arrays.
// •    Extract product details using destructuring.
// •    Add new products using spread operator.
 
 
const inventory1 = [
    { id: 1, product: "Laptop", quantity: 10 },
    { id: 2, product: "Mouse", quantity: 25 }
];
 
const inventory2 = [
    { id: 3, product: "Keyboard", quantity: 15 },
    { id: 4, product: "Monitor", quantity: 8 }
];
 
 
const mergedInventory = [...inventory1, ...inventory2];
 
console.log("Merged Inventory:");
console.log(mergedInventory);
 
 
const { id, product, quantity } = mergedInventory[0];
 
console.log("\nProduct Details:");
console.log("ID:", id);
console.log("Product:", product);
console.log("Quantity:", quantity);
 
 
const updatedInventory = [
    ...mergedInventory,
    { id: 5, product: "Printer", quantity: 5 }
];
 
console.log("\nUpdated Inventory:");
console.log(updatedInventory);
 
// output:
// Merged Inventory:
// [
//  { id: 1, product: 'Laptop', quantity: 10 },
//  { id: 2, product: 'Mouse', quantity: 25 },
//  { id: 3, product: 'Keyboard', quantity: 15 },
//  { id: 4, product: 'Monitor', quantity: 8 }
// ]
 
// Product Details:
// ID: 1
// Product: Laptop
// Quantity: 10
// Updated Inventory:
// [
//  { id: 1, product: 'Laptop', quantity: 10 },
//  { id: 2, product: 'Mouse', quantity: 25 },
//  { id: 3, product: 'Keyboard', quantity: 15 },
//  { id: 4, product: 'Monitor', quantity: 8 },
//  { id: 5, product: 'Printer', quantity: 5 }
// ]
 
//--------------------------------------------------------------------------//
 
// Task 15: WhatsApp Group Management
// Concepts: push(), pop(), shift(), unshift(), splice()
// Requirements:
// •    Add members.
// •    Remove members.
// •    Insert member at specific position.
// •    Display final group list.
 
 
let groupMembers = ["Rahul", "Kavin", "John"];
 
console.log("Initial Group:");
console.log(groupMembers);
 
 
groupMembers.push("David");
groupMembers.unshift("Arun");
 
console.log("\nAfter Adding Members:");
console.log(groupMembers);
 
 
groupMembers.pop();
groupMembers.shift();
 
console.log("\nAfter Removing Members:");
console.log(groupMembers);
 
 
groupMembers.splice(1, 0, "Priya");
 
console.log("\nAfter Inserting Member:");
console.log(groupMembers);
 
 
console.log("\nFinal Group List:");
groupMembers.forEach(member => {
    console.log(member);
});
 
 
// output:Initial Group:
// [ 'Rahul', 'Kavin', 'John' ]
//  After Adding Members:
// [ 'Arun', 'Rahul', 'Kavin', 'John', 'David' ]
//  After Removing Members:
// [ 'Rahul', 'Kavin', 'John' ]
//  After Inserting Member:
// [ 'Rahul', 'Priya', 'Kavin', 'John' ]
 // Final Group List:
// Rahul
// Priya
// Kavin
// John
 
//---------------------------------------------------------------------------//
 