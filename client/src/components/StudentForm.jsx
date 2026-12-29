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

// same rules as the backend model
const validate = data => {
  const errors = {};
  if (data.name.length < 3) errors.name = 'Name must be at least 3 characters';
  if (!data.rollNo) errors.rollNo = 'Roll number is required';
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Please enter a valid email';
  if (data.phone && !/^[0-9]{10}$/.test(data.phone)) errors.phone = 'Phone number must be 10 digits';
  if (!data.course) errors.course = 'Please select a course';
  if (!data.semester) errors.semester = 'Please select a semester';
  if (!data.gender) errors.gender = 'Please select gender';
  return errors;
};

function StudentForm({ initialData, onSubmit, submitText, saving }) {
  // fill the form with the old values when editing
  const [form, setForm] = useState(() => {
    const start = { ...emptyForm };
    Object.keys(emptyForm).forEach(key => {
      if (initialData && initialData[key] != null) start[key] = String(initialData[key]);
    });
    return start;
  });
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = e => {
    e.preventDefault();

    // send only the form fields
    const data = {};
    Object.keys(emptyForm).forEach(key => {
      data[key] = String(form[key] ?? '').trim();
    });
    data.semester = Number(data.semester);

    const formErrors = validate(data);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    onSubmit(data);
  };

  const fieldClass = name => (errors[name] ? 'invalid' : '');

  return (
    <form className="card student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div>
          <label htmlFor="name">Name *</label>
          <input id="name" name="name" className={fieldClass('name')} value={form.name} onChange={handleChange} />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="rollNo">Roll No *</label>
          <input id="rollNo" name="rollNo" className={fieldClass('rollNo')} value={form.rollNo} onChange={handleChange} />
          {errors.rollNo && <p className="field-error">{errors.rollNo}</p>}
        </div>

        <div>
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" className={fieldClass('email')} value={form.email} onChange={handleChange} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" className={fieldClass('phone')} value={form.phone} onChange={handleChange} />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="course">Course *</label>
          <select id="course" name="course" className={fieldClass('course')} value={form.course} onChange={handleChange}>
            <option value="">Select course</option>
            {courseList.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.course && <p className="field-error">{errors.course}</p>}
        </div>

        <div>
          <label htmlFor="semester">Semester *</label>
          <select id="semester" name="semester" className={fieldClass('semester')} value={form.semester} onChange={handleChange}>
            <option value="">Select semester</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.semester && <p className="field-error">{errors.semester}</p>}
        </div>

        <div>
          <label htmlFor="gender">Gender *</label>
          <select id="gender" name="gender" className={fieldClass('gender')} value={form.gender} onChange={handleChange}>
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="field-error">{errors.gender}</p>}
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
