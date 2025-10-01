'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const SocialSubstanceTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    socialMediaUsage: '',
    alcoholConsumption: '',
    smokingStatus: '',
    recreationalDrugs: ''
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

    if (!formData.socialMediaUsage) {
      newErrors.socialMediaUsage = 'Social media usage is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Social & Substance Use information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Seven" role="tabpanel" aria-labelledby="Seven-tab">
      <div className="plant_box">
        <h4 className="form_title">Social, Consumer & <span>Substance Use Behavior</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Social Media Usage</label>
            <select 
              className={`form-select ${errors.socialMediaUsage ? 'is-invalid' : ''}`}
              name="socialMediaUsage"
              value={formData.socialMediaUsage}
              onChange={handleInputChange}
            >
              <option value="">Select Usage Level</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Rarely">Rarely</option>
              <option value="Never">Never</option>
            </select>
            {errors.socialMediaUsage && <p className="text-danger">{errors.socialMediaUsage}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Technology & Access <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SocialSubstanceTab;
