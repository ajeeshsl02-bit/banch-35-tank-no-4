let employees = [
   {
      name: "Ajeesh",
      id: 101,
      salary: 30000
   },
   {
      name: "John",
      id: 102,
      salary: 60000
   }
];

for (let emp of employees) {
   console.log("Name :", emp.name);
   console.log("ID :", emp.id);
   console.log("Salary :", emp.salary);

   if (emp.salary > 30000) {
      console.log("Employee Eligible For Bonus");
   } else {
      console.log("Employee Not Eligible For Bonus");
   }

   console.log("------------------");
}

let studentName = "Ajeesh";

let mark1 = 85;
let mark2 = 78;
let mark3 = 92;

let total = mark1 + mark2 + mark3;


let percentage = total / 3;

console.log("Student Name :", studentName);
console.log("Total Marks :", total);
console.log("Percentage :", percentage);

if (percentage >= 90) {
    console.log("Grade : A+");
} 
else if (percentage >= 80) {
    console.log("Grade : A");
} 
else if (percentage >= 70) {
    console.log("Grade : B");
} 
else if (percentage >= 60) {
    console.log("Grade : C");
} 
else {
    console.log("Grade : Fail");
}

let products = [
   { name: "Laptop", price: 50000 },
   { name: "Mouse", price: 1000 },
   { name: "Keyboard", price: 2000 }
];


function calculateBill() {
   let total = 0;

   // Loop through products
   for (let item of products) {
      total += item.price;
   }

   console.log("Total Bill : ₹" + total);

   if (total > 5000) {
      let discount = total * 0.10;
      let finalBill = total - discount;

      console.log("10% Discount Applied : ₹" + discount);
      console.log("Final Bill : ₹" + finalBill);
   } else {
      console.log("No Discount Applied");
   }
}
calculateBill();

let username = "ajeesh";
let password = "12345";

let result =
   (username === "ajeesh" && password === "12345")
   ? "Login Success"
   : "Invalid Credentials";

console.log(result);

let signal = "Red";

switch (signal) {
   case "Red":
      console.log("Stop");
      break;

   case "Yellow":
      console.log("Ready");
      break;

   case "Green":
      console.log("Go");
      break;

   default:
      console.log("Invalid Signal");
}

let balance = Number(prompt("Enter Account Balance:"));
let withdrawAmount = Number(prompt("Enter Withdrawal Amount:"));

if (withdrawAmount <= balance) {
    let remainingBalance = balance - withdrawAmount;

    console.log("Withdrawal Successful");
    console.log("Withdraw Amount : ₹" + withdrawAmount);
    console.log("Remaining Balance : ₹" + remainingBalance);
} 
else {
    console.log("Insufficient Balance");
}

function placeOrder(callback) {
    console.log("Order Received");
    callback();
}

function prepareFood(callback) {
    console.log("Food Preparing");
    callback();
}

function deliverFood() {
    console.log("Food Delivered");
}

placeOrder(function () {
    prepareFood(function () {
        deliverFood();
    });
});

function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offers = cashbackOffers();

// Generate offers one by one
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);

let age = 25;
let weight = 55;

if (age > 18) {
    
    if (weight > 50) {
        console.log("Eligible For Treatment");
    } 
    else {
        console.log("Not Eligible");
    }

} 
else {
    console.log("Not Eligible");
}



function addEmployee(id, name, salary) {
  employees.push({ id, name, salary });
  console.log("Employee Added Successfully");
}


function viewEmployees() {
  console.log("Employee List:");
  for (let emp of employees) {
    console.log(emp);
  }
}

function calculateBonus() {
  for (let emp of employees) {
    if (emp.salary > 50000) {
      console.log(emp.name + " Eligible For Bonus");
    } else {
      console.log(emp.name + " Not Eligible For Bonus");
    }
  }
}


function searchEmployee(id) {
  let found = false;

  for (let emp of employees) {
    if (emp.id === id) {
      console.log("Employee Found:", emp);
      found = true;
    }
  }

  if (!found) {
    console.log("Employee Not Found");
  }
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  console.log("Employee Deleted Successfully");
}


function totalEmployees() {
  console.log("Total Employees:", employees.length);
}


function processEmployee(callback) {
  console.log("Processing...");
  callback();
}

addEmployee(103, "arun", 45000);

viewEmployees();

calculateBonus();

searchEmployee(102);

deleteEmployee(101);

totalEmployees();

processEmployee(function () {
  console.log("Callback Function Executed");
});