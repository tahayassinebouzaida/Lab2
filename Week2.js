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
  {/* The answers of the Step 8:
  1/ I did understand how to define functions in a component and define variables (inside and outside the component)
  2/ I'm still confused when it comes to submitting my work in GitHub
  3/ I learned how to submit my work in the GitHub
  */}
    </div>
  );
}

export default App;

