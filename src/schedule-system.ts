type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
type TimeSlot = "8:30-10:00" | "10:15-11:45" | "12:15-13:45" | "14:00-15:30" | "15:45-17:15";
type CourseType = "Lecture" | "Seminar" | "Lab" | "Practice";

type Professor = {
    id: number;
    name: string;
    department: string;
};

type Classroom = {
    number: string;
    capacity: number;
    hasProjector: boolean;
};

type Course = {
    id: number;
    name: string;
    type: CourseType;
};

type Lesson = {
    id: number;
    courseId: number;
    professorId: number;
    classroomNumber: string;
    dayOfWeek: DayOfWeek;
    timeSlot: TimeSlot;
};

type ScheduleConflict = {
    type: "ProfessorConflict" | "ClassroomConflict";
    lessonDetails: Lesson;
};

const professors: Professor[] = [];
const classrooms: Classroom[] = [];
const courses: Course[] = [];
const schedule: Lesson[] = [];

let lessonIdCounter: number = 1;

function addProfessor(professor: Professor): void {
    professors.push(professor);
    console.log(`Professor ${professor.name} added successfully`);
}

function addClassroom(classroom: Classroom): void {
    classrooms.push(classroom);
    console.log(`Classroom ${classroom.number} added successfully`);
}

function addCourse(course: Course): void {
    courses.push(course);
    console.log(`Course ${course.name} added successfully`);
}

function addLesson(lesson: Lesson): boolean {
    // Перевіряємо конфлікти перед додаванням
    const conflict: ScheduleConflict | null = validateLesson(lesson);

    if (conflict !== null) {
        console.log(`Cannot add lesson: ${conflict.type} detected`);
        return false;
    }

    // Валідація посилань на професора, аудиторію та курс
    const professorExists: boolean = professors.some((p: Professor) => p.id === lesson.professorId);
    const classroomExists: boolean = classrooms.some((c: Classroom) => c.number === lesson.classroomNumber);
    const courseExists: boolean = courses.some((c: Course) => c.id === lesson.courseId);

    if (!professorExists || !classroomExists || !courseExists) {
        console.log("Cannot add lesson: Invalid professor, classroom, or course reference");
        return false;
    }

    schedule.push(lesson);
    console.log("Lesson added successfully");
    return true;
}

function findAvailableClassrooms(timeSlot: TimeSlot, dayOfWeek: DayOfWeek): string[] {
    const occupiedClassrooms: string[] = schedule
        .filter((lesson: Lesson) =>
            lesson.timeSlot === timeSlot && lesson.dayOfWeek === dayOfWeek
        )
        .map((lesson: Lesson) => lesson.classroomNumber);

    return classrooms
        .filter((classroom: Classroom) =>
            occupiedClassrooms.indexOf(classroom.number) === -1
        )
        .map((classroom: Classroom) => classroom.number);
}

function getProfessorSchedule(professorId: number): Lesson[] {
    return schedule.filter((lesson: Lesson) => lesson.professorId === professorId);
}

function getClassroomSchedule(classroomNumber: string): Lesson[] {
    return schedule.filter((lesson: Lesson) => lesson.classroomNumber === classroomNumber);
}

function getCourseSchedule(courseId: number): Lesson[] {
    return schedule.filter((lesson: Lesson) => lesson.courseId === courseId);
}

// Перевіряє конфлікти: професор не може вести дві пари одночасно,
// аудиторія не може бути зайнята двома парами одночасно
function validateLesson(lesson: Lesson): ScheduleConflict | null {
    const professorConflict: Lesson | undefined = schedule.find((l: Lesson) =>
        l.id !== lesson.id &&
        l.professorId === lesson.professorId &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot
    );

    if (professorConflict !== undefined) {
        return {
            type: "ProfessorConflict",
            lessonDetails: professorConflict
        };
    }

    const classroomConflict: Lesson | undefined = schedule.find((l: Lesson) =>
        l.id !== lesson.id &&
        l.classroomNumber === lesson.classroomNumber &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot
    );

    if (classroomConflict !== undefined) {
        return {
            type: "ClassroomConflict",
            lessonDetails: classroomConflict
        };
    }

    return null;
}

// Обчислює відсоток використання аудиторії
// Загальна кількість слотів: 5 днів × 5 слотів = 25
function getClassroomUtilization(classroomNumber: string): number {
    const totalSlots: number = 25;
    const occupiedSlots: number = schedule.filter(
        (lesson: Lesson) => lesson.classroomNumber === classroomNumber
    ).length;

    const utilization: number = (occupiedSlots / totalSlots) * 100;
    return Math.round(utilization * 100) / 100;
}

function getMostPopularCourseType(): CourseType {
    // Підраховуємо кількість занять для кожного типу
    const typeCounts: { [key: string]: number } = {
        "Lecture": 0,
        "Seminar": 0,
        "Lab": 0,
        "Practice": 0
    };

    schedule.forEach((lesson: Lesson) => {
        const course: Course | undefined = courses.find((c: Course) => c.id === lesson.courseId);
        if (course !== undefined) {
            typeCounts[course.type]++;
        }
    });

    // Знаходимо тип з максимальною кількістю
    let maxCount: number = 0;
    let mostPopular: CourseType = "Lecture";

    (Object.keys(typeCounts) as CourseType[]).forEach((type: CourseType) => {
        if (typeCounts[type] > maxCount) {
            maxCount = typeCounts[type];
            mostPopular = type;
        }
    });

    return mostPopular;
}

function getAllClassroomsUtilization(): { classroom: string; utilization: number }[] {
    return classrooms.map((classroom: Classroom) => ({
        classroom: classroom.number,
        utilization: getClassroomUtilization(classroom.number)
    }));
}

function reassignClassroom(lessonId: number, newClassroomNumber: string): boolean {
    const lessonIndex: number = schedule.findIndex((l: Lesson) => l.id === lessonId);

    if (lessonIndex === -1) {
        console.log("Lesson not found");
        return false;
    }

    // Створюємо тимчасове заняття для перевірки конфліктів
    const lesson: Lesson = schedule[lessonIndex];
    const tempLesson: Lesson = {
        ...lesson,
        classroomNumber: newClassroomNumber
    };

    const classroomExists: boolean = classrooms.some(
        (c: Classroom) => c.number === newClassroomNumber
    );

    if (!classroomExists) {
        console.log("Classroom does not exist");
        return false;
    }

    const conflict: ScheduleConflict | null = validateLesson(tempLesson);

    if (conflict !== null) {
        console.log(`Cannot reassign: ${conflict.type} detected`);
        return false;
    }

    schedule[lessonIndex].classroomNumber = newClassroomNumber;
    console.log("Classroom reassigned successfully");
    return true;
}

function cancelLesson(lessonId: number): void {
    const index: number = schedule.findIndex((l: Lesson) => l.id === lessonId);

    if (index !== -1) {
        schedule.splice(index, 1);
        console.log("Lesson cancelled successfully");
    } else {
        console.log("Lesson not found");
    }
}

function updateProfessor(professorId: number, updates: Partial<Omit<Professor, 'id'>>): boolean {
    const professor: Professor | undefined = professors.find((p: Professor) => p.id === professorId);

    if (professor === undefined) {
        console.log("Professor not found");
        return false;
    }

    if (updates.name !== undefined) {
        professor.name = updates.name;
    }
    if (updates.department !== undefined) {
        professor.department = updates.department;
    }

    console.log("Professor updated successfully");
    return true;
}

function printFullSchedule(): void {
    console.log("=== FULL SCHEDULE ===");
    schedule.forEach((lesson: Lesson) => {
        const course: Course | undefined = courses.find((c: Course) => c.id === lesson.courseId);
        const professor: Professor | undefined = professors.find((p: Professor) => p.id === lesson.professorId);

        console.log(
            `[${lesson.dayOfWeek} ${lesson.timeSlot}] ` +
            `${course?.name || 'Unknown'} (${course?.type || 'Unknown'}) - ` +
            `Prof. ${professor?.name || 'Unknown'} - ` +
            `Room ${lesson.classroomNumber}`
        );
    });
}

function generateLessonId(): number {
    return lessonIdCounter++;
}

function initializeTestData(): void {
    addProfessor({ id: 1, name: "Dr. Ivan Petrov", department: "Computer Science" });
    addProfessor({ id: 2, name: "Dr. Maria Kovalenko", department: "Mathematics" });
    addProfessor({ id: 3, name: "Dr. Oleksandr Shevchenko", department: "Physics" });
    addProfessor({ id: 4, name: "Dr. Anna Bondarenko", department: "Computer Science" });

    addClassroom({ number: "101", capacity: 30, hasProjector: true });
    addClassroom({ number: "102", capacity: 50, hasProjector: true });
    addClassroom({ number: "201", capacity: 25, hasProjector: false });
    addClassroom({ number: "301", capacity: 40, hasProjector: true });
    addClassroom({ number: "Lab-1", capacity: 20, hasProjector: true });

    addCourse({ id: 1, name: "TypeScript Programming", type: "Lecture" });
    addCourse({ id: 2, name: "TypeScript Lab", type: "Lab" });
    addCourse({ id: 3, name: "Advanced Mathematics", type: "Lecture" });
    addCourse({ id: 4, name: "Math Seminar", type: "Seminar" });
    addCourse({ id: 5, name: "Physics Practice", type: "Practice" });

    addLesson({
        id: generateLessonId(),
        courseId: 1,
        professorId: 1,
        classroomNumber: "101",
        dayOfWeek: "Monday",
        timeSlot: "8:30-10:00"
    });

    addLesson({
        id: generateLessonId(),
        courseId: 2,
        professorId: 4,
        classroomNumber: "Lab-1",
        dayOfWeek: "Monday",
        timeSlot: "10:15-11:45"
    });

    addLesson({
        id: generateLessonId(),
        courseId: 3,
        professorId: 2,
        classroomNumber: "102",
        dayOfWeek: "Tuesday",
        timeSlot: "8:30-10:00"
    });

    addLesson({
        id: generateLessonId(),
        courseId: 4,
        professorId: 2,
        classroomNumber: "201",
        dayOfWeek: "Wednesday",
        timeSlot: "12:15-13:45"
    });

    addLesson({
        id: generateLessonId(),
        courseId: 5,
        professorId: 3,
        classroomNumber: "301",
        dayOfWeek: "Thursday",
        timeSlot: "14:00-15:30"
    });

    addLesson({
        id: generateLessonId(),
        courseId: 1,
        professorId: 1,
        classroomNumber: "101",
        dayOfWeek: "Friday",
        timeSlot: "10:15-11:45"
    });

    console.log("\n=== Test data initialized ===\n");
}

function demonstrateSystem(): void {
    console.log("=== UNIVERSITY SCHEDULE MANAGEMENT SYSTEM ===\n");

    initializeTestData();

    console.log("Available classrooms on Monday 8:30-10:00:");
    console.log(findAvailableClassrooms("8:30-10:00", "Monday"));
    console.log();

    console.log("Schedule for Dr. Ivan Petrov (ID: 1):");
    console.log(getProfessorSchedule(1));
    console.log();

    console.log("Classroom 101 utilization:");
    console.log(getClassroomUtilization("101") + "%");
    console.log();

    console.log("Most popular course type:");
    console.log(getMostPopularCourseType());
    console.log();

    console.log("Attempting to add conflicting lesson:");
    const conflictResult: boolean = addLesson({
        id: generateLessonId(),
        courseId: 3,
        professorId: 1,
        classroomNumber: "102",
        dayOfWeek: "Monday",
        timeSlot: "8:30-10:00"
    });
    console.log(`Result: ${conflictResult}\n`);

    console.log("Reassigning classroom for lesson 1:");
    reassignClassroom(1, "102");
    console.log();

    printFullSchedule();
    console.log();

    console.log("=== CLASSROOM UTILIZATION STATISTICS ===");
    getAllClassroomsUtilization().forEach((stat) => {
        console.log(`Room ${stat.classroom}: ${stat.utilization}%`);
    });
}

demonstrateSystem();

export {
    type DayOfWeek,
    type TimeSlot,
    type CourseType,
    type Professor,
    type Classroom,
    type Course,
    type Lesson,
    type ScheduleConflict,
    addProfessor,
    addClassroom,
    addCourse,
    addLesson,
    findAvailableClassrooms,
    getProfessorSchedule,
    getClassroomSchedule,
    getCourseSchedule,
    validateLesson,
    getClassroomUtilization,
    getMostPopularCourseType,
    getAllClassroomsUtilization,
    reassignClassroom,
    cancelLesson,
    updateProfessor,
    printFullSchedule,
    generateLessonId
};
