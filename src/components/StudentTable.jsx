export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) {
    return (
      <div className="panel empty">
        No matching student records found. Add a student or clear the search filter.
      </div>
    );
  }

  return (
    <div className="panel table-wrap">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Track</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.rollNo}</td>
              <td>{s.fullName}</td>
              <td>{s.email}</td>
              <td>{s.track}</td>
              <td>
                <span className={`badge ${s.status.toLowerCase().replace(/\s+/g, "-")}`}>
                  {s.status}
                </span>
              </td>
              <td className="row-actions">
                <button type="button" className="btn small" onClick={() => onEdit(s)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn small danger"
                  onClick={() => onDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
