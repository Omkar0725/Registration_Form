import React, { useState } from 'react';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    age: '',
    gender: '',
    city: '',
    otherCountry: '',
    otherCity: ''
  });

  const cities = [
    '', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
    'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for registering!');
  };

  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '3rem',
      background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
      borderRadius: '24px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      backdropFilter: 'blur(10px)',
      animation: 'fadeIn 0.6s ease-out'
    }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{
          color: '#4a5568',
          fontSize: '2rem',
          fontWeight: '600',
          marginBottom: '1rem',
          position: 'relative',
          display: 'inline-block'
        }}>
          Registration Form
        </h2>
        <p style={{
          color: '#718096',
          fontSize: '1.1rem',
          maxWidth: '600px',
          margin: '2rem auto 0',
          lineHeight: '1.6'
        }}>Please fill in your details below</p>
      </div>

      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>

        {/* Name + Mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={labelStyle}><span style={iconStyle}>👤</span> Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}><span style={iconStyle}>📱</span> Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              pattern="[0-9]{10}"
              required
              style={inputStyle}
            />
          </div>
        </div>

        {/* Email + Age */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={labelStyle}><span style={iconStyle}>📧</span> Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}><span style={iconStyle}>🎂</span> Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              min="1"
              max="120"
              required
              style={inputStyle}
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <label style={labelStyle}><span style={iconStyle}>⚤</span> Gender</label>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {['Male', 'Female', 'Other'].map(g => (
              <label key={g} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 1.5rem',
                background: formData.gender === g.toLowerCase() ? '#f0f4ff' : 'white',
                border: `2px solid ${formData.gender === g.toLowerCase() ? '#667eea' : '#e2e8f0'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                flex: '1',
                minWidth: '120px',
                justifyContent: 'center'
              }}>
                <input
                  type="radio"
                  name="gender"
                  value={g.toLowerCase()}
                  checked={formData.gender === g.toLowerCase()}
                  onChange={handleChange}
                  style={{ display: 'none' }}
                />
                <span style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: formData.gender === g.toLowerCase() ? 'linear-gradient(45deg, #667eea, #764ba2)' : '#f7fafc',
                  color: formData.gender === g.toLowerCase() ? 'white' : 'inherit',
                  borderRadius: '50%',
                  fontSize: '1.2rem'
                }}>
                  {g === 'Male' ? '👨' : g === 'Female' ? '👩' : '🧑'}
                </span>
                {g}
              </label>
            ))}
          </div>
        </div>

        {/* City Selection */}
        <div>
          <label style={labelStyle}><span style={iconStyle}>🏙️</span> City</label>

          <select
            name="city"
            value={formData.city}
            onChange={(e) => {
              handleChange(e);
              if (e.target.value !== "Other") {
                setFormData(prev => ({ ...prev, otherCountry: '', otherCity: '' }));
              }
            }}
            required
            style={{
              width: '100%',
              padding: '1rem 1.25rem',
              fontSize: '1rem',
              border: '2px solid #e2e8f0',
              borderRadius: '12px',
              background: 'white'
            }}
          >
            <option value="">Select your city</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Extra fields when Other is selected */}
          {formData.city === "Other" && (
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

              <div>
                <label style={labelStyle}><span style={iconStyle}>🌍</span> Country</label>
                <input
                  type="text"
                  name="otherCountry"
                  value={formData.otherCountry}
                  onChange={handleChange}
                  required
                  placeholder="Enter your country"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}><span style={iconStyle}>🏙️</span> City </label>
                <input
                  type="text"
                  name="otherCity"
                  value={formData.otherCity}
                  onChange={handleChange}
                  required
                  placeholder="Enter your city"
                  style={inputStyle}
                />
              </div>

            </div>
          )}
        </div>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginTop: '2rem',
          flexWrap: 'wrap'
        }}>
          <button type="submit" style={submitBtnStyle}>
            <span style={{ fontSize: '1.2rem' }}>✓</span>
            Submit Registration
          </button>

          <button
            type="button"
            onClick={() => setFormData({
              name: '',
              mobile: '',
              email: '',
              age: '',
              gender: '',
              city: '',
              otherCountry: '',
              otherCity: ''
            })}
            style={resetBtnStyle}
          >
            <span style={{ fontSize: '1.2rem' }}>↺</span>
            Reset Form
          </button>
        </div>

      </form>
    </div>
  );
};

export default React.memo(RegistrationForm);


// 🔥 Reusable CSS Styles
const labelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: '#4a5568',
  fontWeight: '600',
  marginBottom: '0.75rem',
  fontSize: '1rem'
};

const iconStyle = { fontSize: '1.2rem' };

const inputStyle = {
  width: '75%',
  padding: '1rem 1.25rem',
  fontSize: '1rem',
  border: '2px solid #e2e8f0',
  borderRadius: '12px',
  background: 'white',
  transition: 'all 0.3s ease',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
};

const submitBtnStyle = {
  padding: '1rem 2rem',
  fontSize: '1.1rem',
  fontWeight: '600',
  borderRadius: '12px',
  background: 'linear-gradient(45deg, #667eea, #764ba2)',
  color: 'white',
  cursor: 'pointer',
  minWidth: '200px',
  border: 'none'
};

const resetBtnStyle = {
  padding: '1rem 2rem',
  fontSize: '1.1rem',
  fontWeight: '600',
  borderRadius: '12px',
  background: 'white',
  color: '#4a5568',
  cursor: 'pointer',
  minWidth: '200px',
  border: '2px solid #e2e8f0'
};
