"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mathOperations_1 = require("./mathOperations");
// Hardcoded numbers
var num1 = 10;
var num2 = 5;
console.log("Addition:", (0, mathOperations_1.add)(num1, num2));
console.log("Subtraction:", (0, mathOperations_1.subtract)(num1, num2));
console.log("Multiplication:", (0, mathOperations_1.multiply)(num1, num2));
console.log("Division:", (0, mathOperations_1.divide)(num1, num2));











//tsc mathOperations.ts main.ts
//node main.js