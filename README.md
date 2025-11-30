# Практична робота №6 - TypeScript & Enum

## Тема
Розробка системи управління навчальним процесом університету з використанням Enum

## Мета
- Набути практичних навичок роботи з TypeScript Enum
- Створити типобезпечну систему управління університетом
- Застосувати Enum для категоризації даних

## Структура проекту

📄 **[src/university-system.ts](./src/university-system.ts)** - повна реалізація системи в одному файлі

## Реалізовані Enums

### 1. StudentStatus
Статус студента в університеті:
```typescript
enum StudentStatus {
    Active = 'Active',
    Academic_Leave = 'Academic_Leave',
    Graduated = 'Graduated',
    Expelled = 'Expelled',
}
```

### 2. CourseType
Тип курсу:
```typescript
enum CourseType {
    Mandatory = 'Mandatory',
    Optional = 'Optional',
    Special = 'Special',
}
```

### 3. Semester
Семестр навчання:
```typescript
enum Semester {
    First = 'First',
    Second = 'Second',
}
```

### 4. GradeValue
Оцінки (з числовими значеннями):
```typescript
enum GradeValue {
    Excellent = 5,
    Good = 4,
    Satisfactory = 3,
    Unsatisfactory = 2,
}
```

### 5. Faculty
Факультети університету:
```typescript
enum Faculty {
    Computer_Science = 'Computer_Science',
    Economics = 'Economics',
    Law = 'Law',
    Engineering = 'Engineering',
}
```

## Інтерфейси

### Student
```typescript
interface Student {
    id: number
    fullName: string
    faculty: Faculty
    year: number
    status: StudentStatus
    enrollmentDate: Date
    groupNumber: string
}
```

### Course
```typescript
interface Course {
    id: number
    name: string
    type: CourseType
    credits: number
    semester: Semester
    faculty: Faculty
    maxStudents: number
}
```

### Grade
```typescript
interface Grade {
    studentId: number
    courseId: number
    grade: GradeValue
    date: Date
    semester: Semester
}
```

## Клас UniversityManagementSystem

### Основні методи

#### 1. `enrollStudent(student: Omit<Student, "id">): Student`
Зараховує нового студента до університету.

**Приклад:**
```typescript
const student = university.enrollStudent({
    fullName: 'Іван Петренко',
    faculty: Faculty.Computer_Science,
    year: 2,
    status: StudentStatus.Active,
    enrollmentDate: new Date('2023-09-01'),
    groupNumber: 'CS-22',
})
```

#### 2. `registerForCourse(studentId: number, courseId: number): void`
Реєструє студента на курс з повною валідацією.

**Валідація:**
- ✅ Перевірка існування студента та курсу
- ✅ Перевірка статусу студента (тільки Active можуть реєструватися)
- ✅ Перевірка відповідності факультету
- ✅ Перевірка, чи не зареєстрований вже
- ✅ Перевірка максимальної кількості студентів

**Приклад:**
```typescript
university.registerForCourse(student.id, course.id)
```

#### 3. `setGrade(studentId: number, courseId: number, grade: GradeValue): void`
Виставляє оцінку студенту за курс.

**Валідація:**
- ✅ Перевірка, чи студент зареєстрований на курс
- ✅ Можливість оновлення оцінки

**Приклад:**
```typescript
university.setGrade(student.id, course.id, GradeValue.Excellent)
```

#### 4. `updateStudentStatus(studentId: number, newStatus: StudentStatus): void`
Оновлює статус студента з валідацією переходів.

**Правила валідації:**
- ❌ Неможливо змінити статус випускника (Graduated)
- ❌ Неможливо змінити статус виключеного (Expelled)
- ❌ Неможливо перевести з Academic_Leave одразу в Graduated

**Приклад:**
```typescript
university.updateStudentStatus(student.id, StudentStatus.Academic_Leave)
```

#### 5. `getStudentsByFaculty(faculty: Faculty): Student[]`
Повертає всіх студентів певного факультету.

```typescript
const csStudents = university.getStudentsByFaculty(Faculty.Computer_Science)
```

#### 6. `getStudentGrades(studentId: number): Grade[]`
Повертає всі оцінки студента.

#### 7. `getAvailableCourses(faculty: Faculty, semester: Semester): Course[]`
Повертає доступні курси для факультету та семестру.

```typescript
const courses = university.getAvailableCourses(
    Faculty.Computer_Science,
    Semester.First
)
```

#### 8. `calculateAverageGrade(studentId: number): number`
Обчислює середній бал студента.

```typescript
const avg = university.calculateAverageGrade(student.id) // 4.5
```

### Додаткові методи

#### 9. `getHonorStudents(faculty: Faculty)`
Повертає список відмінників (середній бал >= 4.5) по факультету.

```typescript
const honorStudents = university.getHonorStudents(Faculty.Computer_Science)
// [{ student: Student, averageGrade: 5 }, ...]
```

#### 10. `getCourseStatistics(courseId: number)`
Повертає детальну статистику по курсу:
- Кількість зареєстрованих студентів
- Середня оцінка
- Розподіл оцінок

```typescript
const stats = university.getCourseStatistics(course.id)
```

#### 11. `printStudentInfo(studentId: number): void`
Виводить детальну інформацію про студента з усіма оцінками.

## Приклади використання

### Приклад 1: Зарахування та реєстрація

```typescript
const university = new UniversityManagementSystem()

// Зарахування студента
const student = university.enrollStudent({
    fullName: 'Марія Коваленко',
    faculty: Faculty.Computer_Science,
    year: 2,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: 'CS-22',
})

// Додавання курсу
const course = university.addCourse({
    name: 'TypeScript Programming',
    type: CourseType.Mandatory,
    credits: 5,
    semester: Semester.First,
    faculty: Faculty.Computer_Science,
    maxStudents: 30,
})

// Реєстрація на курс
university.registerForCourse(student.id, course.id)
```

### Приклад 2: Виставлення оцінок та обчислення середнього балу

```typescript
// Виставлення оцінок
university.setGrade(student.id, course1.id, GradeValue.Excellent)
university.setGrade(student.id, course2.id, GradeValue.Good)

// Обчислення середнього балу
const average = university.calculateAverageGrade(student.id) // 4.5
```

### Приклад 3: Валідація при реєстрації

```typescript
// ✗ Спроба реєструвати студента на курс іншого факультету
university.registerForCourse(economicsStudent.id, csCourse.id)
// Помилка: Course "TypeScript Programming" is not available for Economics faculty

// ✗ Спроба реєструвати неактивного студента
university.updateStudentStatus(student.id, StudentStatus.Academic_Leave)
university.registerForCourse(student.id, course.id)
// Помилка: Student is not active
```

### Приклад 4: Пошук відмінників

```typescript
const honorStudents = university.getHonorStudents(Faculty.Computer_Science)

honorStudents.forEach(item => {
    console.log(`${item.student.fullName}: ${item.averageGrade}`)
})
// Марія Коваленко: 5
// Іван Петренко: 4.5
```

## Особливості реалізації

### 1. Використання Enum для типобезпеки
```typescript
// TypeScript перевіряє, що передано правильне значення
university.updateStudentStatus(id, StudentStatus.Active) // ✓
university.updateStudentStatus(id, "active") // ✗ Type error!
```

### 2. Числові значення в Enum GradeValue
```typescript
// Можна використовувати як числа для обчислень
const average = grades.reduce((sum, g) => sum + g.grade, 0) / grades.length
```

### 3. Валідація бізнес-логіки
Всі методи включають перевірки:
- Існування сутностей (студенти, курси)
- Відповідність факультетів
- Обмеження кількості студентів
- Правила переходів між статусами

### 4. Інформативні повідомлення
```
✓ - Успішна операція
✗ - Помилка
⚠ - Попередження
```

## Результат виконання

```bash
npm run build
node dist/university-system.js
```

**Вивід:**
```
=== UNIVERSITY MANAGEMENT SYSTEM ===

--- Enrolling Students ---
✓ Student Іван Петренко enrolled with ID 1
✓ Student Марія Коваленко enrolled with ID 2

--- Registering for Courses ---
✓ Student Іван Петренко registered for course "TypeScript Programming"
✗ Course "TypeScript Programming" is not available for Economics faculty

--- Setting Grades ---
✓ Grade 5 set for Іван Петренко in "TypeScript Programming"

--- Honor Students (Computer Science) ---
  - Марія Коваленко: 5 (Graduated)
  - Іван Петренко: 4.5 (Academic_Leave)
```

## Переваги використання Enum

1. **Типобезпека** - неможливо передати невірне значення
2. **Автодоповнення** - IDE підказує доступні значення
3. **Рефакторинг** - легко змінити значення в одному місці
4. **Читабельність** - код стає більш зрозумілим
5. **Валідація** - TypeScript перевіряє на етапі компіляції

## Посилання

📂 **Вихідний код:** [src/university-system.ts](./src/university-system.ts)

## Автор
Denys Harkavenko - Практична робота №6
