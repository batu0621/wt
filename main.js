"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var student_1 = require("./student");
// Creating two Student objects
var student1 = new student_1.Student("Tanvi", 101, [85, 90, 92]);
var student2 = new student_1.Student("Rahul", 102, [78, 80, 75]);
// Displaying student details
student1.displayInfo();
student2.displayInfo();



//npm install -g typescript
//tsc student.ts main.ts
//node main.js

