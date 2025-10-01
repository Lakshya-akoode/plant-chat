'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const LifestyleHabitsTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    physicalActivityLevel: '',
    sleepHours: '',
    stressLevel: '',
    hobbies: []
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

    if (!formData.physicalActivityLevel) {
      newErrors.physicalActivityLevel = 'Physical activity level is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Lifestyle & Daily Habits information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Four" role="tabpanel" aria-labelledby="Four-tab">
      <div className="plant_box">
        <h4 className="form_title">Lifestyle & <span>Daily Habits</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Physical Activity Level</label>
            <select 
              className={`form-select ${errors.physicalActivityLevel ? 'is-invalid' : ''}`}
              name="physicalActivityLevel"
              value={formData.physicalActivityLevel}
              onChange={handleInputChange}
            >
              <option value="">Select Activity Level</option>
              <option value="Sedentary">Sedentary</option>
              <option value="Lightly Active">Lightly Active</option>
              <option value="Moderately Active">Moderately Active</option>
              <option value="Very Active">Very Active</option>
              <option value="Extremely Active">Extremely Active</option>
            </select>
            {errors.physicalActivityLevel && <p className="text-danger">{errors.physicalActivityLevel}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Diet & Nutrition <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LifestyleHabitsTab;
