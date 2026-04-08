import React from "react";
import StudentList from "./StudentList";
import AddStudent from "./AddStudent";

function App() {
  return (
    <div>
      <h2>Student Management</h2>
      <AddStudent />
      <StudentList />
    </div>
  );
}

export default App;