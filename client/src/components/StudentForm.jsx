import { useState } from 'react';
import { Link } from 'react-router-dom';

const courseList = ['B.Tech CSE', 'B.Tech IT', 'B.Tech ECE', 'B.Tech ME', 'BCA', 'MCA', 'BBA'];

const emptyForm = {
  name: '',
  rollNo: '',
  email: '',
  phone: '',
  course: '',
  semester: '',
  gender: '',
  city: ''
};

function StudentForm({ initialData, onSubmit, submitText, saving }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialData });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    // send only the form fields
    const data = {};
    Object.keys(emptyForm).forEach(key => {
      data[key] = String(form[key] ?? '').trim();
    });
    data.semester = Number(data.semester);

    onSubmit(data);
  };

  return (
    <form className="card student-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div>
          <label htmlFor="name">Name *</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
        </div>

        <div>
          <label htmlFor="rollNo">Roll No *</label>
          <input id="rollNo" name="rollNo" value={form.rollNo} onChange={handleChange} />
        </div>

        <div>
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        </div>

        <div>
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
        </div>

        <div>
          <label htmlFor="course">Course *</label>
          <select id="course" name="course" value={form.course} onChange={handleChange}>
            <option value="">Select course</option>
            {courseList.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="semester">Semester *</label>
          <select id="semester" name="semester" value={form.semester} onChange={handleChange}>
            <option value="">Select semester</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="gender">Gender *</label>
          <select id="gender" name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="city">City</label>
          <input id="city" name="city" value={form.city} onChange={handleChange} />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : submitText}
        </button>
        <Link to="/students" className="btn btn-light">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default StudentForm;
