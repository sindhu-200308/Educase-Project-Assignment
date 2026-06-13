import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';

function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const isValid =
    form.fullName.trim() !== '' &&
    form.phone.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      navigate('/account');
    }
  };

  return (
    <div className="signup-page">
      <h1 className="signup-title">
        Create your <br /> PopX account
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">
            Full Name<span className="required">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange('fullName')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">
            Phone number<span className="required">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={handleChange('phone')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email address<span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="Marry Doe"
            value={form.email}
            onChange={handleChange('email')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Password<span className="required">*</span>
          </label>
          <input
            id="password"
            type="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={handleChange('password')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="company">Company name</label>
          <input
            id="company"
            type="text"
            placeholder="Marry Doe"
            value={form.company}
            onChange={handleChange('company')}
          />
        </div>

        <div className="form-group">
          <label className="agency-label">
            Are you an Agency?<span className="required">*</span>
          </label>
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={form.isAgency === 'yes'}
                onChange={handleChange('isAgency')}
              />
              <span className="radio-custom" />
              Yes
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={form.isAgency === 'no'}
                onChange={handleChange('isAgency')}
              />
              <span className="radio-custom" />
              No
            </label>
          </div>
        </div>

        <button type="submit" className="signup-btn" disabled={!isValid}>
          Create Account
        </button>
      </form>
    </div>
  );
}

export default SignUp;
