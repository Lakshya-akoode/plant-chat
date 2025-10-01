'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const TechnologyAccessTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    deviceTypes: [],
    internetAccess: '',
    appUsage: '',
    technologyComfort: ''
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

    if (!formData.internetAccess) {
      newErrors.internetAccess = 'Internet access is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Technology & Access information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  return (
    <div className="tab-pane fade show active" id="Eight" role="tabpanel" aria-labelledby="Eight-tab">
      <div className="plant_box">
        <h4 className="form_title">Technology & <span>Access</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Internet Access</label>
            <select 
              className={`form-select ${errors.internetAccess ? 'is-invalid' : ''}`}
              name="internetAccess"
              value={formData.internetAccess}
              onChange={handleInputChange}
            >
              <option value="">Select Internet Access</option>
              <option value="High-speed broadband">High-speed broadband</option>
              <option value="Basic broadband">Basic broadband</option>
              <option value="Mobile data only">Mobile data only</option>
              <option value="Limited access">Limited access</option>
              <option value="No access">No access</option>
            </select>
            {errors.internetAccess && <p className="text-danger">{errors.internetAccess}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Final Step <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TechnologyAccessTab;
