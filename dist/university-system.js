"use strict";
// ============================================================
// ENUMS
// ============================================================
var StudentStatus;
(function (StudentStatus) {
    StudentStatus["Active"] = "Active";
    StudentStatus["Academic_Leave"] = "Academic_Leave";
    StudentStatus["Graduated"] = "Graduated";
    StudentStatus["Expelled"] = "Expelled";
})(StudentStatus || (StudentStatus = {}));
var CourseType;
(function (CourseType) {
    CourseType["Mandatory"] = "Mandatory";
    CourseType["Optional"] = "Optional";
    CourseType["Special"] = "Special";
})(CourseType || (CourseType = {}));
var Semester;
(function (Semester) {
    Semester["First"] = "First";
    Semester["Second"] = "Second";
})(Semester || (Semester = {}));
var GradeValue;
(function (GradeValue) {
    GradeValue[GradeValue["Excellent"] = 5] = "Excellent";
    GradeValue[GradeValue["Good"] = 4] = "Good";
    GradeValue[GradeValue["Satisfactory"] = 3] = "Satisfactory";
    GradeValue[GradeValue["Unsatisfactory"] = 2] = "Unsatisfactory";
})(GradeValue || (GradeValue = {}));
var Faculty;
(function (Faculty) {
    Faculty["Computer_Science"] = "Computer_Science";
    Faculty["Economics"] = "Economics";
    Faculty["Law"] = "Law";
    Faculty["Engineering"] = "Engineering";
})(Faculty || (Faculty = {}));
// ============================================================
// UNIVERSITY MANAGEMENT SYSTEM CLASS
// ============================================================
class UniversityManagementSystem {
    constructor() {
        this.students = [];
        this.courses = [];
        this.grades = [];
        this.courseRegistrations = [];
        this.studentIdCounter = 1;
        this.courseIdCounter = 1;
    }
    /**
     * Зараховує нового студента до університету
     * @param student - дані студента без ID
     * @returns створений студент з ID
     */
    enrollStudent(student) {
        const newStudent = Object.assign({ id: this.studentIdCounter++ }, student);
        this.students.push(newStudent);
        console.log(`✓ Student ${newStudent.fullName} enrolled with ID ${newStudent.id}`);
        return newStudent;
    }
    /**
     * Додає новий курс до системи
     * @param course - дані курсу без ID
     * @returns створений курс з ID
     */
    addCourse(course) {
        const newCourse = Object.assign({ id: this.courseIdCounter++ }, course);
        this.courses.push(newCourse);
        console.log(`✓ Course "${newCourse.name}" added with ID ${newCourse.id}`);
        return newCourse;
    }
    /**
     * Реєструє студента на курс з валідацією
     * @param studentId - ID студента
     * @param courseId - ID курсу
     */
    registerForCourse(studentId, courseId) {
        const student = this.students.find((s) => s.id === studentId);
        const course = this.courses.find((c) => c.id === courseId);
        // Перевірка існування студента та курсу
        if (!student) {
            console.error(`✗ Student with ID ${studentId} not found`);
            return;
        }
        if (!course) {
            console.error(`✗ Course with ID ${courseId} not found`);
            return;
        }
        // Перевірка статусу студента
        if (student.status !== StudentStatus.Active) {
            console.error(`✗ Student ${student.fullName} is not active (status: ${student.status})`);
            return;
        }
        // Перевірка відповідності факультету
        if (student.faculty !== course.faculty) {
            console.error(`✗ Course "${course.name}" is not available for ${student.faculty} faculty`);
            return;
        }
        // Перевірка, чи студент вже зареєстрований
        const alreadyRegistered = this.courseRegistrations.some((reg) => reg.studentId === studentId && reg.courseId === courseId);
        if (alreadyRegistered) {
            console.error(`✗ Student ${student.fullName} is already registered for "${course.name}"`);
            return;
        }
        // Перевірка кількості студентів на курсі
        const currentStudentsCount = this.courseRegistrations.filter((reg) => reg.courseId === courseId).length;
        if (currentStudentsCount >= course.maxStudents) {
            console.error(`✗ Course "${course.name}" is full (${course.maxStudents}/${course.maxStudents} students)`);
            return;
        }
        // Реєстрація студента
        this.courseRegistrations.push({
            studentId,
            courseId,
            registrationDate: new Date(),
        });
        console.log(`✓ Student ${student.fullName} registered for course "${course.name}"`);
    }
    /**
     * Виставляє оцінку студенту за курс
     * @param studentId - ID студента
     * @param courseId - ID курсу
     * @param grade - оцінка
     */
    setGrade(studentId, courseId, grade) {
        const student = this.students.find((s) => s.id === studentId);
        const course = this.courses.find((c) => c.id === courseId);
        if (!student) {
            console.error(`✗ Student with ID ${studentId} not found`);
            return;
        }
        if (!course) {
            console.error(`✗ Course with ID ${courseId} not found`);
            return;
        }
        // Перевірка, чи студент зареєстрований на курс
        const isRegistered = this.courseRegistrations.some((reg) => reg.studentId === studentId && reg.courseId === courseId);
        if (!isRegistered) {
            console.error(`✗ Student ${student.fullName} is not registered for "${course.name}"`);
            return;
        }
        // Перевірка, чи оцінка вже виставлена
        const existingGrade = this.grades.find((g) => g.studentId === studentId && g.courseId === courseId);
        if (existingGrade) {
            console.warn(`⚠ Updating grade for ${student.fullName} in "${course.name}" from ${existingGrade.grade} to ${grade}`);
            existingGrade.grade = grade;
            existingGrade.date = new Date();
        }
        else {
            this.grades.push({
                studentId,
                courseId,
                grade,
                date: new Date(),
                semester: course.semester,
            });
            console.log(`✓ Grade ${grade} set for ${student.fullName} in "${course.name}"`);
        }
    }
    /**
     * Оновлює статус студента з валідацією
     * @param studentId - ID студента
     * @param newStatus - новий статус
     */
    updateStudentStatus(studentId, newStatus) {
        const student = this.students.find((s) => s.id === studentId);
        if (!student) {
            console.error(`✗ Student with ID ${studentId} not found`);
            return;
        }
        const oldStatus = student.status;
        // Валідація зміни статусу
        if (oldStatus === StudentStatus.Graduated) {
            console.error(`✗ Cannot change status of graduated student ${student.fullName}`);
            return;
        }
        if (oldStatus === StudentStatus.Expelled) {
            console.error(`✗ Cannot change status of expelled student ${student.fullName}`);
            return;
        }
        if (oldStatus === StudentStatus.Academic_Leave &&
            newStatus === StudentStatus.Graduated) {
            console.error(`✗ Cannot graduate student on academic leave. Set status to Active first.`);
            return;
        }
        student.status = newStatus;
        console.log(`✓ Student ${student.fullName} status changed from ${oldStatus} to ${newStatus}`);
    }
    /**
     * Отримує список студентів певного факультету
     * @param faculty - факультет
     * @returns масив студентів
     */
    getStudentsByFaculty(faculty) {
        return this.students.filter((student) => student.faculty === faculty);
    }
    /**
     * Отримує всі оцінки студента
     * @param studentId - ID студента
     * @returns масив оцінок
     */
    getStudentGrades(studentId) {
        return this.grades.filter((grade) => grade.studentId === studentId);
    }
    /**
     * Отримує доступні курси для факультету та семестру
     * @param faculty - факультет
     * @param semester - семестр
     * @returns масив курсів
     */
    getAvailableCourses(faculty, semester) {
        return this.courses.filter((course) => course.faculty === faculty && course.semester === semester);
    }
    /**
     * Обчислює середній бал студента
     * @param studentId - ID студента
     * @returns середній бал або 0, якщо немає оцінок
     */
    calculateAverageGrade(studentId) {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0) {
            return 0;
        }
        const sum = studentGrades.reduce((total, grade) => total + grade.grade, 0);
        const average = sum / studentGrades.length;
        return Math.round(average * 100) / 100;
    }
    /**
     * Отримує список відмінників (середній бал >= 4.5) по факультету
     * @param faculty - факультет
     * @returns масив студентів-відмінників з їх середніми балами
     */
    getHonorStudents(faculty) {
        const facultyStudents = this.getStudentsByFaculty(faculty);
        return facultyStudents
            .map((student) => ({
            student,
            averageGrade: this.calculateAverageGrade(student.id),
        }))
            .filter((item) => item.averageGrade >= 4.5 && item.averageGrade > 0)
            .sort((a, b) => b.averageGrade - a.averageGrade);
    }
    /**
     * Отримує статистику по курсу
     * @param courseId - ID курсу
     * @returns об'єкт зі статистикою
     */
    getCourseStatistics(courseId) {
        const course = this.courses.find((c) => c.id === courseId);
        const enrolledStudents = this.courseRegistrations.filter((reg) => reg.courseId === courseId).length;
        const courseGrades = this.grades.filter((g) => g.courseId === courseId);
        const gradeDistribution = {
            5: 0,
            4: 0,
            3: 0,
            2: 0,
        };
        courseGrades.forEach((grade) => {
            gradeDistribution[grade.grade]++;
        });
        const averageGrade = courseGrades.length > 0
            ? courseGrades.reduce((sum, g) => sum + g.grade, 0) / courseGrades.length
            : 0;
        return {
            course,
            enrolledStudents,
            averageGrade: Math.round(averageGrade * 100) / 100,
            gradeDistribution,
        };
    }
    /**
     * Виводить детальну інформацію про студента
     * @param studentId - ID студента
     */
    printStudentInfo(studentId) {
        const student = this.students.find((s) => s.id === studentId);
        if (!student) {
            console.error(`✗ Student with ID ${studentId} not found`);
            return;
        }
        console.log('\n=== STUDENT INFORMATION ===');
        console.log(`ID: ${student.id}`);
        console.log(`Name: ${student.fullName}`);
        console.log(`Faculty: ${student.faculty}`);
        console.log(`Year: ${student.year}`);
        console.log(`Group: ${student.groupNumber}`);
        console.log(`Status: ${student.status}`);
        console.log(`Enrollment Date: ${student.enrollmentDate.toLocaleDateString()}`);
        const studentGrades = this.getStudentGrades(studentId);
        const averageGrade = this.calculateAverageGrade(studentId);
        console.log(`\nGrades (${studentGrades.length} courses):`);
        studentGrades.forEach((grade) => {
            const course = this.courses.find((c) => c.id === grade.courseId);
            console.log(`  - ${course === null || course === void 0 ? void 0 : course.name}: ${grade.grade} (${grade.semester} semester)`);
        });
        console.log(`\nAverage Grade: ${averageGrade}`);
    }
}
// ============================================================
// ДЕМОНСТРАЦІЯ РОБОТИ СИСТЕМИ
// ============================================================
function demonstrateUniversitySystem() {
    var _a, _b;
    console.log('=== UNIVERSITY MANAGEMENT SYSTEM ===\n');
    const university = new UniversityManagementSystem();
    // Додавання студентів
    console.log('--- Enrolling Students ---');
    const student1 = university.enrollStudent({
        fullName: 'Іван Петренко',
        faculty: Faculty.Computer_Science,
        year: 2,
        status: StudentStatus.Active,
        enrollmentDate: new Date('2023-09-01'),
        groupNumber: 'CS-22',
    });
    const student2 = university.enrollStudent({
        fullName: 'Марія Коваленко',
        faculty: Faculty.Computer_Science,
        year: 2,
        status: StudentStatus.Active,
        enrollmentDate: new Date('2023-09-01'),
        groupNumber: 'CS-22',
    });
    const student3 = university.enrollStudent({
        fullName: 'Олександр Шевченко',
        faculty: Faculty.Economics,
        year: 1,
        status: StudentStatus.Active,
        enrollmentDate: new Date('2024-09-01'),
        groupNumber: 'EC-24',
    });
    console.log();
    // Додавання курсів
    console.log('--- Adding Courses ---');
    const course1 = university.addCourse({
        name: 'TypeScript Programming',
        type: CourseType.Mandatory,
        credits: 5,
        semester: Semester.First,
        faculty: Faculty.Computer_Science,
        maxStudents: 30,
    });
    const course2 = university.addCourse({
        name: 'Data Structures',
        type: CourseType.Mandatory,
        credits: 4,
        semester: Semester.First,
        faculty: Faculty.Computer_Science,
        maxStudents: 30,
    });
    const course3 = university.addCourse({
        name: 'Microeconomics',
        type: CourseType.Mandatory,
        credits: 4,
        semester: Semester.First,
        faculty: Faculty.Economics,
        maxStudents: 25,
    });
    console.log();
    // Реєстрація на курси
    console.log('--- Registering for Courses ---');
    university.registerForCourse(student1.id, course1.id);
    university.registerForCourse(student1.id, course2.id);
    university.registerForCourse(student2.id, course1.id);
    university.registerForCourse(student2.id, course2.id);
    // Спроба реєстрації на курс іншого факультету
    university.registerForCourse(student3.id, course1.id);
    // Правильна реєстрація
    university.registerForCourse(student3.id, course3.id);
    console.log();
    // Виставлення оцінок
    console.log('--- Setting Grades ---');
    university.setGrade(student1.id, course1.id, GradeValue.Excellent);
    university.setGrade(student1.id, course2.id, GradeValue.Good);
    university.setGrade(student2.id, course1.id, GradeValue.Excellent);
    university.setGrade(student2.id, course2.id, GradeValue.Excellent);
    university.setGrade(student3.id, course3.id, GradeValue.Good);
    // Спроба виставити оцінку студенту, який не зареєстрований
    university.setGrade(student3.id, course2.id, GradeValue.Good);
    console.log();
    // Зміна статусу студента
    console.log('--- Updating Student Status ---');
    university.updateStudentStatus(student1.id, StudentStatus.Academic_Leave);
    university.updateStudentStatus(student2.id, StudentStatus.Graduated);
    // Спроба змінити статус випускника
    university.updateStudentStatus(student2.id, StudentStatus.Active);
    console.log();
    // Отримання студентів по факультету
    console.log('--- Students by Faculty (Computer Science) ---');
    const csStudents = university.getStudentsByFaculty(Faculty.Computer_Science);
    csStudents.forEach((s) => console.log(`  - ${s.fullName} (${s.status})`));
    console.log();
    // Середній бал
    console.log('--- Average Grades ---');
    console.log(`${student1.fullName}: ${university.calculateAverageGrade(student1.id)}`);
    console.log(`${student2.fullName}: ${university.calculateAverageGrade(student2.id)}`);
    console.log(`${student3.fullName}: ${university.calculateAverageGrade(student3.id)}`);
    console.log();
    // Відмінники
    console.log('--- Honor Students (Computer Science) ---');
    const honorStudents = university.getHonorStudents(Faculty.Computer_Science);
    honorStudents.forEach((item) => {
        console.log(`  - ${item.student.fullName}: ${item.averageGrade} (${item.student.status})`);
    });
    console.log();
    // Статистика по курсу
    console.log('--- Course Statistics ---');
    const stats = university.getCourseStatistics(course1.id);
    console.log(`Course: ${(_a = stats.course) === null || _a === void 0 ? void 0 : _a.name}`);
    console.log(`Enrolled: ${stats.enrolledStudents}/${(_b = stats.course) === null || _b === void 0 ? void 0 : _b.maxStudents}`);
    console.log(`Average Grade: ${stats.averageGrade}`);
    console.log('Grade Distribution:');
    console.log(`  5 (Excellent): ${stats.gradeDistribution[5]}`);
    console.log(`  4 (Good): ${stats.gradeDistribution[4]}`);
    console.log(`  3 (Satisfactory): ${stats.gradeDistribution[3]}`);
    console.log(`  2 (Unsatisfactory): ${stats.gradeDistribution[2]}`);
    console.log();
    // Детальна інформація про студента
    university.printStudentInfo(student1.id);
}
// Запуск демонстрації
demonstrateUniversitySystem();
//# sourceMappingURL=university-system.js.map