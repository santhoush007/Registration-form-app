import React, { useState } from 'react';
import './RegistrationForm.css'; // We will update this CSS file next

const RegistrationForm = () => {
  // A single state object for all form inputs
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  // State to manage and display success or error messages
  const [formStatus, setFormStatus] = useState({ message: '', type: '' });

  // A single handler for all input changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // Clear any previous status messages when the user starts typing again
    if (formStatus.message) {
      setFormStatus({ message: '', type: '' });
    }
  };

  // Handler for form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevents page reload
    
    // Check if any field is empty
    if (!formData.username || !formData.email || !formData.password) {
      setFormStatus({ message: 'Please enter all the fields', type: 'error' });
    } else {
      // If all fields are filled, show success message
      setFormStatus({ 
        message: `User ${formData.username} successfully registered!!`, 
        type: 'success' 
      });
      console.log('Form Submitted:', formData);
      
      // Optional: Clear the form fields after successful submission
      setFormData({
        username: '',
        email: '',
        password: '',
      });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Create an Account</h2>

        {/* Display Success or Error Messages Here */}
        {formStatus.message && (
          <div className={`message ${formStatus.type}`}>
            {formStatus.message}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegistrationForm;