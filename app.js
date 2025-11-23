
// Answer1

// increment or decrement operator
var a = 10;

console.log("Result:");
console.log("The value of a is: " + a);
console.log("........................................");

console.log("The value of ++a is: " + (++a));

console.log("");
console.log("The value of a++ is: " + (a++));
console.log("Now the value of a is: " + a);

console.log("");
console.log("The value of --a is: " + (--a));
console.log("Now the value of a is: " + a);

console.log("");
console.log("The value of a-- is: " + (a--));
console.log("Now the value of a is: " + a);

console.log("=================================");


// Answer2

var a = 2, b = 1;

// Step 1: --a
var step1 = --a;
console.log("--a = " + step1);

// Step 2: --a - --b
var step2 = --a - --b;
console.log("--a - --b = " + step2);

// Step 3: --a - --b + ++b
var step3 = --a - --b + ++b;
console.log("--a - --b + ++b = " + step3);

// Step 4: Full expression: --a - --b + ++b + b--
var result = --a - --b + ++b + b--;
console.log("Final expression: --a - --b + ++b + b-- = " + result);

// display results in alert
alert(
  "Initial values:\n a = 2, b = 1" +
  "\n\nStep-by-step:" +
  "\n1) --a; → a becomes 1" +
  "\n2) --a - --b; → (1 - 0) = 1" +
  "\n3) --a - --b + ++b; → (0 - 0 + 1) = 1" +
  "\n4) --a - --b + ++b + b--; → Final result = 3" +
  "\n\nFinal values:\n a = 1, b = 0, result = 3"
);

// Answer3

user input
var username = prompt("Enter Your Name");

// greetings

alert("Hello " + username + "! Welcome to our Website");
console.log("Hello " + username + "! Welcome to our Website");

Answer4


var table = +prompt("Enter a Number to show its Table:");

if (table) {
    console.log("Multiplication Table of " + table);
    console.log("---------------------------");

    if (true) console.log(table +  "x  1 = "  + (table * 1));

    if (true) console.log(table +  "x  2 = "  + (table * 2));

    if (true) console.log(table +  "x  3 = "  + (table * 3));

    if (true) console.log(table +  "x  4 = "  + (table * 4));

    if (true) console.log(table +  "x  5 = "  + (table * 5));

    if (true) console.log(table +  "x  6 = "  + (table * 6));

    if (true) console.log(table +  "x  7 = "  + (table * 7));

    if (true) console.log(table +  "x  8 = "  + (table * 8));

    if (true) console.log(table +  "x  9 = "  + (table * 9));

    if (true) console.log(table +  "x  10 = "  + (table * 10));
}

if (!table){
     console.log("Multiplication Table of " + 5);
    console.log("---------------------------");

    if (true) console.log(5 +  "x  1 = "  + (5 * 1));

    if (true) console.log(5 +  "x  2 = "  + (5 * 2));

    if (true) console.log(5 +  "x  3 = "  + (5 * 3));

    if (true) console.log(5 +  "x  4 = "  + (5 * 4));

    if (true) console.log(5 +  "x  5 = "  + (5 * 5));

    if (true) console.log(5 +  "x  6 = "  + (5 * 6));

    if (true) console.log(5 +  "x  7 = "  + (5 * 7));

    if (true) console.log(5 +  "x  8 = "  + (5 * 8));

    if (true) console.log(5 +  "x  9 = "  + (5 * 9));

    if (true) console.log(5 +  "x  10 = "  + (5 * 10));
}

// Answer5
// a) Take three subject names from user
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

// b) Total marks for each subject
var totalExamMarks = 100;

// c & d) Take obtained marks for each subject
var marks1 = +prompt("Enter obtained marks in " + subject1 + ":");
var marks2 = +prompt("Enter obtained marks in " + subject2 + ":");
var marks3 = +prompt("Enter obtained marks in " + subject3 + ":");

// e) Calculate total and percentage
var totalMarks = totalExamMarks * 3;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / totalMarks) * 100;

// Show summary in alert
alert(
  "Subject Marks Summary:\n\n" +
  subject1 + ": " + marks1 + "/" + totalExamMarks + "\n" +
  subject2 + ": " + marks2 + "/" + totalExamMarks + "\n" +
  subject3 + ": " + marks3 + "/" + totalExamMarks + "\n\n" +
  "Total Marks: " + obtainedMarks + "/" + totalMarks + "\n" +
  "Percentage: " + percentage + "%"
);

// display result in console
console.log("Subject Marks Summary:");
console.log(subject1 + " - " + marks1 + "/" + totalExamMarks);
console.log(subject2 + " - " + marks2 + "/" + totalExamMarks);
console.log(subject3 + " - " + marks3 + "/" + totalExamMarks);
console.log("Total Marks: " + obtainedMarks + "/" + totalMarks);
console.log("Percentage: " + percentage + "%");