class Student {
constructor(name, grade) {
this.name = name;
this.grade = grade;
}

display() {
console.log(`Student Name: ${this.name}, Grade: ${this.grade}`);
}
}
const student1 = new Student("Sara", 95);
student1.display();
// Output: Student Name: Sara, Grade: 95