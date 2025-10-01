'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const PlantInteractionTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    gardeningExperience: '',
    plantTypes: [],
    plantCareFrequency: '',
    plantGoals: []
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

    if (!formData.gardeningExperience) {
      newErrors.gardeningExperience = 'Gardening experience is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Plant Interaction information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Six" role="tabpanel" aria-labelledby="Six-tab">
      <div className="plant_box">
        <h4 className="form_title">Plant <span>Interaction</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Gardening Experience</label>
            <select 
              className={`form-select ${errors.gardeningExperience ? 'is-invalid' : ''}`}
              name="gardeningExperience"
              value={formData.gardeningExperience}
              onChange={handleInputChange}
            >
              <option value="">Select Experience Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
              <option value="No Experience">No Experience</option>
            </select>
            {errors.gardeningExperience && <p className="text-danger">{errors.gardeningExperience}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Social & Substance Use <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlantInteractionTab;
