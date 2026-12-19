import { useEffect, useState } from "react";

const INITIAL = {
  fullName: "",
  email: "",
  rollNo: "",
  track: "Full-Stack JS",
  status: "Active",
};

export default function StudentForm({ onSave, editingStudent, onCancel }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
      setErrors({});
    } else {
      setForm(INITIAL);
    }
  }, [editingStudent]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Enter at least 2 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.rollNo.trim()) {
      next.rollNo = "Roll number / ID is required.";
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      rollNo: form.rollNo.trim().toUpperCase(),
    });
    if (!editingStudent) setForm(INITIAL);
  };

  return (
    <form className="panel form-grid" onSubmit={handleSubmit} noValidate>
      <h2>{editingStudent ? "Edit Student" : "Register Student"}</h2>

      <label>
        Full Name
        <input
          type="text"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          placeholder="e.g. Ayesha Khan"
        />
        {errors.fullName && <span className="err">{errors.fullName}</span>}
      </label>

      <label>
        Email
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="ayesha@example.com"
        />
        {errors.email && <span className="err">{errors.email}</span>}
      </label>

      <label>
        Roll No / ID
        <input
          type="text"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          placeholder="STU-101"
        />
        {errors.rollNo && <span className="err">{errors.rollNo}</span>}
      </label>

      <label>
        Track
        <select
          value={form.track}
          onChange={(e) => setForm({ ...form, track: e.target.value })}
        >
          <option>Full-Stack JS</option>
          <option>Cybersecurity &amp; VAPT</option>
          <option>Cloud Computing</option>
        </select>
      </label>

      <label>
        Status
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Active</option>
          <option>On Hold</option>
          <option>Completed</option>
        </select>
      </label>

      <div className="actions">
        <button type="submit" className="btn primary">
          {editingStudent ? "Update Record" : "Add Student"}
        </button>
        {editingStudent && (
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
