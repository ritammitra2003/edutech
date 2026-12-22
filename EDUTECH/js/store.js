window.Store = (function () {
  const KEY = 'edutech_platform_v1';

  function loadDB() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed;
      }
    } catch (_) {}
    const fresh = {
      courses: JSON.parse(JSON.stringify(window.SEED_DATA.courses)),
      teachers: JSON.parse(JSON.stringify(window.SEED_DATA.teachers)),
      students: JSON.parse(JSON.stringify(window.SEED_DATA.students)),
      assignments: JSON.parse(JSON.stringify(window.SEED_DATA.assignments)),
      orders: [
        { id: 'ORD-1001', studentEmail: 'aarav@demo.in', courseId: 'c1', courseTitle: 'Arjuna JEE 2027', amount: 3780, status: 'success', date: '2026-10-12' },
        { id: 'ORD-1002', studentEmail: 'priya@demo.in', courseId: 'c2', courseTitle: 'Lakshya NEET 2027', amount: 4500, status: 'success', date: '2026-11-03' }
      ],
      inquiries: [],
      submissions: {},
      progress: {},
      notes: {},
      bookmarks: [],
      testHistory: [],
      currentUser: null,
      adminLoggedIn: false
    };
    saveDB(fresh);
    return fresh;
  }

  function saveDB(db) {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (_) {}
  }

  function resetDB() {
    try { localStorage.removeItem(KEY); } catch (_) {}
    return loadDB();
  }

  function getCourses() { return loadDB().courses; }
  function getCourse(id) { return loadDB().courses.find(c => c.id === id) || null; }
  function saveCourse(course) {
    const db = loadDB();
    const idx = db.courses.findIndex(c => c.id === course.id);
    if (idx > -1) db.courses[idx] = { ...db.courses[idx], ...course };
    else db.courses.unshift(course);
    saveDB(db);
  }
  function deleteCourse(id) {
    const db = loadDB();
    db.courses = db.courses.filter(c => c.id !== id);
    saveDB(db);
  }

  function getTeachers() { return loadDB().teachers; }
  function getTeacher(id) { return loadDB().teachers.find(t => t.id === id) || null; }
  function saveTeacher(teacher) {
    const db = loadDB();
    const idx = db.teachers.findIndex(t => t.id === teacher.id);
    if (idx > -1) db.teachers[idx] = { ...db.teachers[idx], ...teacher };
    else db.teachers.unshift(teacher);
    saveDB(db);
  }
  function deleteTeacher(id) {
    const db = loadDB();
    db.teachers = db.teachers.filter(t => t.id !== id);
    saveDB(db);
  }

  function getStudents() { return loadDB().students; }
  function deleteStudent(id) {
    const db = loadDB();
    db.students = db.students.filter(s => s.id !== id);
    saveDB(db);
  }
  function updateStudent(id, patch) {
    const db = loadDB();
    const s = db.students.find(x => x.id === id);
    if (s) Object.assign(s, patch);
    if (db.currentUser && db.currentUser.id === id) Object.assign(db.currentUser, patch);
    saveDB(db);
  }

  function registerStudent({ name, email, phone, password, goal }) {
    const db = loadDB();
    if (db.students.some(s => s.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const student = {
      id: 's' + Date.now(),
      name, email, phone, password, goal: goal || 'IIT JEE',
      enrolled: ['c5'], // free starter batch included
      joined: new Date().toISOString().slice(0, 10)
    };
    db.students.unshift(student);
    db.currentUser = student;
    saveDB(db);
    return { ok: true, user: student };
  }

  function loginStudent(email, password) {
    const db = loadDB();
    const user = db.students.find(s => s.email.toLowerCase() === email.toLowerCase() && s.password === password);
    if (!user) return { ok: false, error: 'Invalid email or password. Demo: aarav@demo.in / password123' };
    db.currentUser = user;
    saveDB(db);
    return { ok: true, user };
  }

  function logoutStudent() {
    const db = loadDB();
    db.currentUser = null;
    saveDB(db);
  }

  function getCurrentUser() {
    const db = loadDB();
    if (!db.currentUser) return null;
    return db.students.find(s => s.id === db.currentUser.id) || db.currentUser;
  }

  function enrollCourse(courseId, amount, coupon) {
    const db = loadDB();
    const user = db.currentUser ? db.students.find(s => s.id === db.currentUser.id) : null;
    const course = db.courses.find(c => c.id === courseId);
    if (!course) return null;
    const order = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      studentEmail: user ? user.email : 'guest@demo.in',
      courseId,
      courseTitle: course.title,
      amount,
      coupon: coupon || null,
      status: 'success',
      date: new Date().toISOString().slice(0, 10)
    };
    db.orders.unshift(order);
    if (user && !user.enrolled.includes(courseId)) {
      user.enrolled.push(courseId);
      db.currentUser = user;
    }
    saveDB(db);
    return order;
  }

  function markLessonDone(lessonId) {
    const db = loadDB();
    const uid = db.currentUser ? db.currentUser.id : 'guest';
    if (!db.progress[uid]) db.progress[uid] = [];
    if (!db.progress[uid].includes(lessonId)) db.progress[uid].push(lessonId);
    saveDB(db);
  }
  function getCompletedLessons() {
    const db = loadDB();
    const uid = db.currentUser ? db.currentUser.id : 'guest';
    return db.progress[uid] || [];
  }

  function saveNote(lessonId, text) {
    const db = loadDB();
    db.notes[lessonId] = text;
    saveDB(db);
  }
  function getNote(lessonId) { return loadDB().notes[lessonId] || ''; }

  function toggleBookmark(lessonId) {
    const db = loadDB();
    if (db.bookmarks.includes(lessonId)) db.bookmarks = db.bookmarks.filter(x => x !== lessonId);
    else db.bookmarks.push(lessonId);
    saveDB(db);
    return db.bookmarks.includes(lessonId);
  }
  function isBookmarked(lessonId) { return loadDB().bookmarks.includes(lessonId); }

  function submitAssignment(assignmentId, linkOrNote) {
    const db = loadDB();
    const uid = db.currentUser ? db.currentUser.id : 'guest';
    if (!db.submissions[uid]) db.submissions[uid] = {};
    db.submissions[uid][assignmentId] = { note: linkOrNote, at: new Date().toLocaleDateString() };
    saveDB(db);
  }
  function getSubmissions() {
    const db = loadDB();
    const uid = db.currentUser ? db.currentUser.id : 'guest';
    return db.submissions[uid] || {};
  }

  function addTestAttempt(attempt) {
    const db = loadDB();
    db.testHistory.unshift(attempt);
    saveDB(db);
  }
  function getTestHistory() { return loadDB().testHistory || []; }

  function addInquiry(inq) {
    const db = loadDB();
    db.inquiries.unshift({ id: 'inq' + Date.now(), ...inq, date: new Date().toISOString().slice(0, 10) });
    saveDB(db);
  }
  function getInquiries() { return loadDB().inquiries || []; }
  function getOrders() { return loadDB().orders || []; }

  // Admin auth (demo credentials — replace with real backend in production)
  function loginAdmin(email, pass) {
    if (email.trim().toLowerCase() === 'admin@edutech.in' && pass === 'Admin@123') {
      const db = loadDB();
      db.adminLoggedIn = true;
      saveDB(db);
      return true;
    }
    return false;
  }
  function logoutAdmin() {
    const db = loadDB();
    db.adminLoggedIn = false;
    saveDB(db);
  }
  function isAdmin() { return !!loadDB().adminLoggedIn; }

  return {
    loadDB, saveDB, resetDB,
    getCourses, getCourse, saveCourse, deleteCourse,
    getTeachers, getTeacher, saveTeacher, deleteTeacher,
    getStudents, deleteStudent, updateStudent,
    registerStudent, loginStudent, logoutStudent, getCurrentUser,
    enrollCourse, markLessonDone, getCompletedLessons,
    saveNote, getNote, toggleBookmark, isBookmarked,
    submitAssignment, getSubmissions,
    addTestAttempt, getTestHistory,
    addInquiry, getInquiries, getOrders,
    loginAdmin, logoutAdmin, isAdmin
  };
})();
