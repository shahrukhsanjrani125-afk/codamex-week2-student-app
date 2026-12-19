import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./index.css";

const STORAGE_KEY = "codamex_week2_students_v1";

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const editingStudent = useMemo(
    () => students.find((s) => s.id === editingId) || null,
    [students, editingId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) =>
      [s.fullName, s.email, s.rollNo, s.track, s.status].some((v) =>
        v.toLowerCase().includes(q)
      )
    );
  }, [students, query]);

  const handleSave = (payload) => {
    if (editingId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingId ? { ...payload, id: editingId } : s))
      );
      setEditingId(null);
      return;
    }
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now());
    setStudents((prev) => [{ ...payload, id }, ...prev]);
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingId === id) setEditingId(null);
  };

  return (
    <main className="app">
      <header className="top">
        <div>
          <h1>Student Registration &amp; Management</h1>
          <p>React CRUD app with validation, live search, and local persistence.</p>
        </div>
        <div className="stat">Total: {students.length}</div>
      </header>

      <section className="layout">
        <StudentForm
          onSave={handleSave}
          editingStudent={editingStudent}
          onCancel={() => setEditingId(null)}
        />

        <div className="right-col">
          <div className="toolbar">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email, roll no, track, or status..."
              aria-label="Search students"
            />
          </div>
          <StudentTable
            students={filtered}
            onEdit={(s) => setEditingId(s.id)}
            onDelete={handleDelete}
          />
        </div>
      </section>
    </main>
  );
}
