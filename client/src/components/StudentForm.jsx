import { useState } from 'react';
import { Link } from 'react-router-dom';
import IdCard from './IdCard';

const courseList = ['B.Tech CSE', 'B.Tech IT', 'B.Tech ECE', 'B.Tech ME', 'BCA', 'MCA', 'BBA'];
const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
const genders = ['Male', 'Female', 'Other'];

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
    <form className="form-layout" onSubmit={handleSubmit} noValidate>
      <div className="student-form">
        <section className="form-section">
          <div className="form-section-head">
            <h3>Student details</h3>
            <p>Name and contact details of the student.</p>
          </div>

          <div className="form-grid">
            <div className="field-full">
              <label htmlFor="name">Full name *</label>
              <input id="name" name="name" className={fieldClass('name')} value={form.name} onChange={handleChange} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" className={fieldClass('email')} value={form.email} onChange={handleChange} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" inputMode="numeric" className={fieldClass('phone')} value={form.phone} onChange={handleChange} />
              {errors.phone ? (
                <p className="field-error">{errors.phone}</p>
              ) : (
                <p className="help-text">10 digit mobile number</p>
              )}
            </div>

            <div>
              <label htmlFor="city">City</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} />
            </div>

            <fieldset>
              <legend>Gender *</legend>
              <div className={errors.gender ? 'segmented invalid' : 'segmented'}>
                {genders.map(g => (
                  <label key={g} className={form.gender === g ? 'seg active' : 'seg'}>
                    <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} />
                    {g}
                  </label>
                ))}
              </div>
              {errors.gender && <p className="field-error">{errors.gender}</p>}
            </fieldset>
          </div>
        </section>

        <section className="form-section">
          <div className="form-section-head">
            <h3>Course details</h3>
            <p>Roll number, course and the current semester.</p>
          </div>

          <div className="form-grid">
            <div>
              <label htmlFor="rollNo">Roll No *</label>
              <input id="rollNo" name="rollNo" className={fieldClass('rollNo')} value={form.rollNo} onChange={handleChange} />
              {errors.rollNo && <p className="field-error">{errors.rollNo}</p>}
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

            <fieldset className="field-full">
              <legend>Semester *</legend>
              <div className={errors.semester ? 'segmented invalid' : 'segmented'}>
                {semesters.map(s => (
                  <label key={s} className={form.semester === String(s) ? 'seg active' : 'seg'}>
                    <input
                      type="radio"
                      name="semester"
                      value={s}
                      checked={form.semester === String(s)}
                      onChange={handleChange}
                    />
                    {s}
                  </label>
                ))}
              </div>
              {errors.semester && <p className="field-error">{errors.semester}</p>}
            </fieldset>
          </div>
        </section>

        <div className="form-footer">
          <Link to="/students" className="btn btn-light">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : submitText}
          </button>
        </div>
      </div>

      {/* the id card changes while the user types */}
      <aside className="form-preview" aria-label="ID card preview">
        <div className="preview-head">
          <h3>ID card preview</h3>
          <p>Updates as you fill the form</p>
        </div>
        <IdCard
          name={form.name.trim()}
          rollNo={form.rollNo.trim()}
          course={form.course}
          semester={form.semester}
          city={form.city.trim()}
        />
      </aside>
    </form>
  );
}

export default StudentForm;
