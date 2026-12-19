// Базовий конструктор Person — спільні властивості та методи для Teacher і Student
function Person(name) {
  this.name = name;
  this.courses = [];
}

// Спільний метод додавання курсу (перевіряє тип і дублікати)
Person.prototype.addCourse = function (course) {
  if (!(course instanceof Course)) {
    console.warn("Передано некоректний об'єкт курсу.");
    return false;
  }

  if (this.courses.includes(course)) {
    console.log(`${this.name} вже має курс "${course.title}".`);
    return false;
  }

  this.courses.push(course);
  console.log(`${this.name}: додано курс "${course.title}".`);
  return true;
};

// Спільний метод перегляду курсів
Person.prototype.viewCourses = function () {
  if (this.courses.length === 0) {
    console.log(`${this.name}: список курсів порожній.`);
    return [];
  }

  const titles = this.courses.map((course) => course.title);
  console.log(`Курси (${this.name}): ${titles.join(", ")}.`);
  return titles;
};

// Спільний метод отримання базової інформації
Person.prototype.getInfo = function () {
  return `${this.name} (кількість курсів: ${this.courses.length})`;
};

// Конструктор Course — курс зі списком студентів і призначеним викладачем
function Course(title) {
  this.title = title;
  this.students = [];
  this.teacher = null;
}

// Додавання студента на курс (із синхронізацією списку курсів студента)
Course.prototype.addStudent = function (student) {
  if (!(student instanceof Student)) {
    console.warn("На курс можна додати лише об'єкт Student.");
    return;
  }

  if (this.students.includes(student)) {
    console.log(`Студент ${student.name} вже записаний на курс "${this.title}".`);
    return;
  }

  this.students.push(student);
  console.log(`Студента ${student.name} додано на курс "${this.title}".`);

  if (!student.courses.includes(this)) {
    student.courses.push(this);
  }
};

// Перегляд списку студентів курсу
Course.prototype.getStudents = function () {
  if (this.students.length === 0) {
    console.log(`На курсі "${this.title}" ще немає студентів.`);
    return [];
  }

  const names = this.students.map((student) => student.name);
  console.log(`Студенти курсу "${this.title}": ${names.join(", ")}.`);
  return names;
};

// Виведення зведеної інформації про курс
Course.prototype.getInfo = function () {
  const teacherName = this.teacher ? this.teacher.name : "не призначено";
  return `Курс "${this.title}" | Викладач: ${teacherName} | Студентів: ${this.students.length}`;
};

// Конструктор Teacher — наслідується від Person
function Teacher(name) {
  Person.call(this, name);
}

Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// Розширення методу addCourse для прив'язки викладача до курсу
Teacher.prototype.addCourse = function (course) {
  const added = Person.prototype.addCourse.call(this, course);
  if (added && !course.teacher) {
    course.teacher = this;
  }
};

// Перевизначення getInfo для викладача
Teacher.prototype.getInfo = function () {
  return `Викладач: ${Person.prototype.getInfo.call(this)}`;
};

// Конструктор Student — наслідується від Person
function Student(name) {
  Person.call(this, name);
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Розширення методу addCourse для синхронізації зі списком студентів курсу
Student.prototype.addCourse = function (course) {
  const added = Person.prototype.addCourse.call(this, course);
  if (added && !course.students.includes(this)) {
    course.students.push(this);
  }
};

// Перевизначення getInfo для студента
Student.prototype.getInfo = function () {
  return `Студент: ${Person.prototype.getInfo.call(this)}`;
};

// ===== Демонстрація роботи =====
const jsCourse = new Course("JavaScript Basics");
const webCourse = new Course("HTML & CSS");

const teacher1 = new Teacher("Іван Петренко");
const student1 = new Student("Олена Коваленко");
const student2 = new Student("Андрій Шевченко");

console.log("=== Призначення курсів викладачу ===");
teacher1.addCourse(jsCourse);
teacher1.addCourse(webCourse);
teacher1.addCourse(jsCourse); // перевірка на дублікат

console.log("\n=== Додавання студентів на курси ===");
jsCourse.addStudent(student1);
jsCourse.addStudent(student2);
jsCourse.addStudent(student1); // перевірка на дублікат
student1.addCourse(webCourse);
student2.addCourse(webCourse);

console.log("\n=== Перегляд інформації та курсів ===");
console.log(teacher1.getInfo());
teacher1.viewCourses();

console.log(student1.getInfo());
student1.viewCourses();

console.log(student2.getInfo());
student2.viewCourses();

console.log("\n=== Інформація про курси ===");
console.log(jsCourse.getInfo());
jsCourse.getStudents();

console.log(webCourse.getInfo());
webCourse.getStudents();

console.log("\n=== Перевірка прототипного наслідування ===");
console.log("teacher1 instanceof Person:", teacher1 instanceof Person);
console.log("student1 instanceof Person:", student1 instanceof Person);
console.log(
  "Спільний метод viewCourses:",
  teacher1.viewCourses === student1.viewCourses
);
console.log(
  "Прототип Student.prototype === Person.prototype:",
  Object.getPrototypeOf(Student.prototype) === Person.prototype
);