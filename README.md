# University Schedule Management System

## Опис проекту

Система управління розкладом занять в університеті, реалізована на TypeScript з використанням Union Types, Type Aliases та Arrays.

## Виконані завдання

### 1. Базові типи (Type Aliases та Union Types)

- ✅ `DayOfWeek` - дні тижня (Monday - Friday)
- ✅ `TimeSlot` - часові слоти для занять (5 можливих слотів)
- ✅ `CourseType` - типи занять (Lecture, Seminar, Lab, Practice)

### 2. Основні структури даних

- ✅ `Professor` - інформація про професора (id, name, department)
- ✅ `Classroom` - дані про аудиторію (number, capacity, hasProjector)
- ✅ `Course` - інформація про курс (id, name, type)
- ✅ `Lesson` - заняття в розкладі (courseId, professorId, classroomNumber, dayOfWeek, timeSlot)
- ✅ `ScheduleConflict` - тип конфлікту розкладу

### 3. Робота з масивами даних

- ✅ `professors: Professor[]` - масив професорів
- ✅ `classrooms: Classroom[]` - масив аудиторій
- ✅ `courses: Course[]` - масив курсів
- ✅ `schedule: Lesson[]` - масив занять
- ✅ `addProfessor()` - додавання нового професора
- ✅ `addClassroom()` - додавання нової аудиторії
- ✅ `addCourse()` - додавання нового курсу
- ✅ `addLesson()` - додавання заняття з перевіркою конфліктів

### 4. Функції пошуку та фільтрації

- ✅ `findAvailableClassrooms()` - пошук вільних аудиторій у вказаний час
- ✅ `getProfessorSchedule()` - отримання розкладу професора
- ✅ `getClassroomSchedule()` - отримання розкладу аудиторії
- ✅ `getCourseSchedule()` - отримання розкладу курсу

### 5. Обробка конфліктів та валідація

- ✅ `validateLesson()` - перевірка конфліктів при додаванні заняття
  - Перевірка конфлікту професора (не може вести 2 пари одночасно)
  - Перевірка конфлікту аудиторії (не може бути зайнята 2 парами одночасно)

### 6. Аналіз та звіти

- ✅ `getClassroomUtilization()` - відсоток використання аудиторії
- ✅ `getMostPopularCourseType()` - найпопулярніший тип занять
- ✅ `getAllClassroomsUtilization()` - статистика використання всіх аудиторій
- ✅ `printFullSchedule()` - виведення повного розкладу

### 7. Модифікація даних

- ✅ `reassignClassroom()` - зміна аудиторії для заняття
- ✅ `cancelLesson()` - видалення заняття з розкладу
- ✅ `updateProfessor()` - оновлення інформації про професора

## Як запустити

```bash
# Компіляція TypeScript
npm run build

# Запуск скомпільованого коду
node dist/schedule-system.js
```

## Приклад виводу

```
=== UNIVERSITY SCHEDULE MANAGEMENT SYSTEM ===

Available classrooms on Monday 8:30-10:00:
[ '102', '201', '301', 'Lab-1' ]

Schedule for Dr. Ivan Petrov (ID: 1):
- Monday 8:30-10:00 - TypeScript Programming
- Friday 10:15-11:45 - TypeScript Programming

Classroom 101 utilization: 8%

Most popular course type: Lecture

=== CLASSROOM UTILIZATION STATISTICS ===
Room 101: 4%
Room 102: 8%
Room 201: 4%
Room 301: 4%
Room Lab-1: 4%
```

## Особливості реалізації

### Типізація

Всі функції використовують строгу типізацію TypeScript:
- Примітивні типи: `string`, `number`, `boolean`, `void`
- Type aliases для складних структур
- Union types для обмеження можливих значень
- Явна типізація параметрів та повернутих значень

### Обробка помилок

- Валідація перед додаванням занять
- Перевірка існування професорів, аудиторій та курсів
- Виявлення конфліктів розкладу
- Обробка крайових випадків

### Функціональність

1. **Додавання даних** - професори, аудиторії, курси, заняття
2. **Пошук** - вільні аудиторії, розклад професора/аудиторії/курсу
3. **Валідація** - перевірка конфліктів професора та аудиторії
4. **Аналітика** - використання аудиторій, популярність типів занять
5. **Модифікація** - зміна аудиторії, скасування занять, оновлення даних

## Автор

Denys Harkavenko - Практична робота №3 
