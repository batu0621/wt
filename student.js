"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
var Student = /** @class */ (function () {
    function Student(name, rollNo, marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }
    // Method to calculate average marks
    Student.prototype.getAverage = function () {
        var total = this.marks.reduce(function (sum, m) { return sum + m; }, 0);
        return total / this.marks.length;
    };
    // Method to display student details
    Student.prototype.displayInfo = function () {
        console.log("Name:", this.name);
        console.log("Roll No:", this.rollNo);
        console.log("Average Marks:", this.getAverage());
        console.log("---------------------------------");
    };
    return Student;
}());
exports.Student = Student;
