import React, { useState, useEffect } from 'react';

const AirplaneForm = ({ airplane, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    model: '',
    manufacturer: '',
    registrationNumber: '',
    capacity: '',
    status: 'active',
    yearOfManufacture: '',
    currentLocation: '',
    totalFlightHours: '0'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (airplane) {
      setFormData({
        model: airplane.model || '',
        manufacturer: airplane.manufacturer || '',
        registrationNumber: airplane.registrationNumber || '',
        capacity: airplane.capacity || '',
        status: airplane.status || 'active',
        yearOfManufacture: airplane.yearOfManufacture || '',
        currentLocation: airplane.currentLocation || '',
        totalFlightHours: airplane.totalFlightHours || '0'
      });
    }
  }, [airplane]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.model.trim()) {
      newErrors.model = 'Model is required';
    }
    if (!formData.manufacturer.trim()) {
      newErrors.manufacturer = 'Manufacturer is required';
    }
    if (!formData.registrationNumber.trim()) {
      newErrors.registrationNumber = 'Registration number is required';
    }
    if (!formData.capacity || formData.capacity < 1) {
      newErrors.capacity = 'Capacity must be at least 1';
    }
    if (!formData.yearOfManufacture || formData.yearOfManufacture < 1900) {
      newErrors.yearOfManufacture = 'Year must be after 1900';
    }
    if (formData.totalFlightHours < 0) {
      newErrors.totalFlightHours = 'Flight hours cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const dataToSubmit = {
        ...formData,
        capacity: parseInt(formData.capacity),
        yearOfManufacture: parseInt(formData.yearOfManufacture),
        totalFlightHours: parseFloat(formData.totalFlightHours) || 0,
        registrationNumber: formData.registrationNumber.toUpperCase().trim()
      };
      await onSubmit(dataToSubmit);
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error.error) {
        setErrors({ submit: error.error });
      } else if (error.message) {
        setErrors({ submit: error.message });
      } else {
        setErrors({ submit: 'An error occurred. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="airplane-form-container">
      <h2>{airplane ? 'Edit Airplane' : 'Add New Airplane'}</h2>
      <form onSubmit={handleSubmit} className="airplane-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="model">Model *</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className={errors.model ? 'error' : ''}
            />
            {errors.model && <span className="error-message">{errors.model}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="manufacturer">Manufacturer *</label>
            <input
              type="text"
              id="manufacturer"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              className={errors.manufacturer ? 'error' : ''}
            />
            {errors.manufacturer && <span className="error-message">{errors.manufacturer}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="registrationNumber">Registration Number *</label>
            <input
              type="text"
              id="registrationNumber"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleChange}
              className={errors.registrationNumber ? 'error' : ''}
              placeholder="e.g., N12345"
            />
            {errors.registrationNumber && <span className="error-message">{errors.registrationNumber}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity *</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              min="1"
              className={errors.capacity ? 'error' : ''}
            />
            {errors.capacity && <span className="error-message">{errors.capacity}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="yearOfManufacture">Year of Manufacture *</label>
            <input
              type="number"
              id="yearOfManufacture"
              name="yearOfManufacture"
              value={formData.yearOfManufacture}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear() + 1}
              className={errors.yearOfManufacture ? 'error' : ''}
            />
            {errors.yearOfManufacture && <span className="error-message">{errors.yearOfManufacture}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Active</option>
              <option value="maintenance">Maintenance</option>
              <option value="inactive">Inactive</option>
              <option value="retired">Retired</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="currentLocation">Current Location</label>
            <input
              type="text"
              id="currentLocation"
              name="currentLocation"
              value={formData.currentLocation}
              onChange={handleChange}
              placeholder="e.g., New York, JFK"
            />
          </div>

          <div className="form-group">
            <label htmlFor="totalFlightHours">Total Flight Hours</label>
            <input
              type="number"
              id="totalFlightHours"
              name="totalFlightHours"
              value={formData.totalFlightHours}
              onChange={handleChange}
              min="0"
              step="0.1"
              className={errors.totalFlightHours ? 'error' : ''}
            />
            {errors.totalFlightHours && <span className="error-message">{errors.totalFlightHours}</span>}
          </div>
        </div>

        {errors.submit && <div className="error-message submit-error">{errors.submit}</div>}

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="btn-submit">
            {isSubmitting ? 'Saving...' : (airplane ? 'Update' : 'Create')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AirplaneForm;

