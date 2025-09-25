import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [searchCourse, setSearchCourse] = useState("");
  const [filteredStudents, setFilteredStudents] = useState(null); // null = filter not clicked yet

  // Fetch all students from backend
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error("Error fetching students:", err));
  }, []);

  // Handle Filter button click
  const handleFilter = () => {
    const query = searchCourse.trim().toLowerCase();
    if (!query) {
      setFilteredStudents([]); // empty query = no result
      return;
    }

    const filtered = students.filter(s =>
      s.name.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query) ||
      s.id.toString().includes(query)
    );

    setFilteredStudents(filtered);
  };

  // Determine what to show
  const studentsToShow = filteredStudents === null ? students : filteredStudents;

  return (
    <div className="container">
      <h1>📚 Students API</h1>

      {/* Filter Section */}
      <div className="filter-section">
        <input
          type="text"
          value={searchCourse}
          onChange={(e) => setSearchCourse(e.target.value)}
          placeholder="Enter ID, Name, or Course"
        />
        <button onClick={handleFilter}>Filter</button>
      </div>

      {/* Students Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {studentsToShow.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", fontStyle: "italic" }}>
                No students found
              </td>
            </tr>
          ) : (
            studentsToShow.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
