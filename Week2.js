const courseTitle = "CS220: Advanced Web Development";

function App() {

  const studentName = "Taha Yassine Bouzaida";

  const student = {
    name: studentName,
    age: 20,
    track: "Business Analytics"
  };

  function sayHello() {
    return `Hello ${studentName}, welcome to ${courseTitle}!`;
  }

  return (
    <div>
      <h1>My First React Component 🚀</h1>

      <p>Student Name: {studentName}</p>

      <p>Course: {courseTitle}</p>

      <p>
        Welcome to {courseTitle}, {studentName}!
      </p>

      <label htmlFor="studentInput">Enter your name:</label>
      <input id="studentInput" type="text" />

      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>

      <p>{sayHello()}</p>
    </div>
  );
}

export default App;

