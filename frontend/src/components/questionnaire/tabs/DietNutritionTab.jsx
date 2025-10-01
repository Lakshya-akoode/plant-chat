'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const DietNutritionTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    dietType: '',
    mealsPerDay: '',
    foodAllergies: [],
    supplements: []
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

    if (!formData.dietType) {
      newErrors.dietType = 'Diet type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Diet & Nutrition information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Five" role="tabpanel" aria-labelledby="Five-tab">
      <div className="plant_box">
        <h4 className="form_title">Diet & <span>Nutrition</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Diet Type</label>
            <select 
              className={`form-select ${errors.dietType ? 'is-invalid' : ''}`}
              name="dietType"
              value={formData.dietType}
              onChange={handleInputChange}
            >
              <option value="">Select Diet Type</option>
              <option value="Omnivore">Omnivore</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Pescatarian">Pescatarian</option>
              <option value="Keto">Keto</option>
              <option value="Paleo">Paleo</option>
              <option value="Other">Other</option>
            </select>
            {errors.dietType && <p className="text-danger">{errors.dietType}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Plant Interaction <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DietNutritionTab;
