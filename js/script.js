var question = Number(prompt("Enter question number from 1 to 20:"));
console.log("---------- Question " + question + " ----------");

// ---------- q1: Personalized Greeting ----------
if (question === 1) {
    var name = prompt("Enter your name:");
    var age = Number(prompt("Enter your age:"));
    var birthYear = new Date().getFullYear() - age;
    console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
}

// ---------- q2: Currency Converter ----------
if (question === 2) {
    var egp = Number(prompt("Enter amount in EGP:"));
    var usd = (egp / 47.22).toFixed(2);
    var eur = (egp / 54.35).toFixed(2);
    var gbp = (egp / 61.95).toFixed(2);
    console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
}

//q3
if (question === 3) {   
    var number = Number(prompt("Enter a number:"));
    if (number % 2 === 0) {
        console.log(number + " is an even number");
    } else {
        console.log(number + " is an odd number");
    }
}

//q4
if (question === 4) {
    var hour = Number(prompt("Enter the hour (0-23):"));
    if (hour >= 0 && hour <= 11) {
        console.log("Good morning!");
    } else if (hour >= 12 && hour <= 17) {
        console.log("Good afternoon!");
    } else {
        console.log("Good evening!");
    }
}

// q5
if (question === 5) {
    var score1 = Number(prompt("Enter score 1:"));
    var score2 = Number(prompt("Enter score 2:"));
    var score3 = Number(prompt("Enter score 3:"));
    var average = (score1 + score2 + score3) / 3;
    var status;
    if (average >= 50) {
        status = "Pass";
    } else {
        status = "Fail";
    }
    console.log("Average: " + average.toFixed(2) + ", Status: " + status);
}

//q6
if (question === 6) {
    var num1 = Number(prompt("Enter the first number:"));
    var num2 = Number(prompt("Enter the second number:"));
    var operator = prompt("Enter an operator (+, -, *, /):");
    var result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        default:
            result = "Invalid operator";
    }

    console.log(num1 + " " + operator + " " + num2 + " = " + result);
}

//q7
if (question === 7) {
    var num = Number(prompt("Enter a number:"));
    for (var i = 1; i <= 10; i = i + 1) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

//q8
if (question === 8) {
    var evenNumbers = "";
    for (var i = 2; i <= 10; i = i + 2) {
        evenNumbers = evenNumbers + i;
    }
    console.log(evenNumbers);
}

//q9
if (question === 9) {
    var factorial = 1;
    for (var i = 5; i >= 1; i = i - 1) {
        factorial = factorial * i;
    }
    console.log(factorial);
}

//q10
if (question === 10) {
    var n = 1;
    while (n * n <= 50) {
        n = n + 1;
    }
    console.log(n);
}

//q1
if (question === 11) {
    var first = Number(prompt("Enter the first number:"));
    var second = Number(prompt("Enter the second number:"));
    first = first + second;
    second = first - second;
    first = first - second;
    console.log("After Swapping: num1=" + first + ", num2=" + second);
}

//q12
if (question === 12) {
    var movieAge = Number(prompt("Enter your age:"));
    var ticket = prompt("Do you have a ticket? (yes/no)");
    var hasTicket = Boolean(ticket === "yes");
    var accessGranted = movieAge >= 18 || hasTicket;
    console.log("Access granted: " + accessGranted);
}

// q13-
if (question === 13) {
    var a = Number(prompt("Enter the first number:"));
    var b = Number(prompt("Enter the second number:"));
    var c = Number(prompt("Enter the third number:"));
    var largest;
    if (a >= b) {
        if (a >= c) {
            largest = a;
        } else {
            largest = c;
        }
    } else {
        if (b >= c) {
            largest = b;
        } else {
            largest = c;
        }
    }
    console.log("Largest number is: " + largest);
}

//q14
if (question === 14) {
    var hours = Number(prompt("Enter hours worked:"));
    var rate = Number(prompt("Enter the hourly rate:"));
    var regularHours;
    var overtimeHours;
    if (hours > 40) {
        regularHours = 40;
        overtimeHours = hours - 40;
    } else {
        regularHours = hours;
        overtimeHours = 0;
    }
    var regularPay = regularHours * rate;
    var overtimePay = overtimeHours * rate * 1.5;
    var totalPay = regularPay + overtimePay;
    console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay);
}

//q15
if (question === 15) {
    var weight = Number(prompt("Enter weight in kg:"));
    var height = Number(prompt("Enter height in meters:"));
    var bmi = weight / (height * height);
    var category;
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi <= 24.9) {
        category = "Normal weight";
    } else if (bmi <= 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }
    console.log("BMI: " + bmi.toFixed(2) + " - " + category);
}

//q16
if (question === 16) {
    var subtotal = Number(prompt("Enter the purchase amount:"));
    var tax = subtotal * 0.1;
    var discount = 0;
    if (subtotal > 100) {
        discount = subtotal * 0.05;
    }
    var finalPrice = subtotal + tax - discount;
    console.log("Subtotal: $" + subtotal + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
}

//q17
if (question === 17) {
    var currentBalance = Number(prompt("Enter current balance:"));
    var operation = prompt("Enter operation (1 = Balance, 2 = Withdraw, 3 = Deposit):");
    var amount;

    switch (operation) {
        case "1":
            console.log("Your balance is: $" + currentBalance);
            break;
        case "2":
            amount = Number(prompt("Enter amount:"));
            currentBalance = currentBalance - amount;
            console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
            break;
        case "3":
            amount = Number(prompt("Enter amount:"));
            currentBalance = currentBalance + amount;
            console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
            break;
        default:
            console.log("Invalid operation");
    }
}

// q18
if (question === 18) {
    for (var i = 1; i <= 100; i = i + 1) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

// ---------- q19: Star Pattern Printer ----------
if (question === 19) {
    var rows = Number(prompt("Enter the number of rows:"));
    for (var i = 1; i <= rows; i = i + 1) {
        var stars = "";
        for (var j = 1; j <= i; j = j + 1) {
            stars = stars + "*";
        }
        console.log(stars);
    }
}

// ---------- q20: Sum of Digits ----------
if (question === 20) {
    var numText = prompt("Enter a number:");
    var sum = 0;
    for (var i = 0; i < numText.length; i = i + 1) {
        sum = sum + Number(numText.charAt(i));
    }
    console.log("Sum of digits: " + sum);
}
