'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const EducationOccupationTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    educationLevel: '',
    occupation: '',
    industry: '',
    workStatus: '',
    workLocation: '',
    workHours: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setFormData(data);
    }
  }, [data]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.educationLevel) {
      newErrors.educationLevel = 'Education level is required';
    }

    if (!formData.occupation) {
      newErrors.occupation = 'Occupation is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Education & Occupation information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Three" role="tabpanel" aria-labelledby="Three-tab">
      <div className="plant_box">
        <h4 className="form_title">Education & <span>Occupation</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Education Level</label>
            <select 
              className={`form-select ${errors.educationLevel ? 'is-invalid' : ''}`}
              name="educationLevel"
              value={formData.educationLevel}
              onChange={handleInputChange}
            >
              <option value="">Select Education Level</option>
              <option value="High School">High School</option>
              <option value="Some College">Some College</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
              <option value="Doctorate">Doctorate</option>
              <option value="Other">Other</option>
            </select>
            {errors.educationLevel && <p className="text-danger">{errors.educationLevel}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Occupation</label>
            <input 
              type="text" 
              className={`form-control ${errors.occupation ? 'is-invalid' : ''}`}
              name="occupation"
              placeholder="Enter your occupation" 
              value={formData.occupation}
              onChange={handleInputChange}
            />
            {errors.occupation && <p className="text-danger">{errors.occupation}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Lifestyle & Daily Habits <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EducationOccupationTab;
