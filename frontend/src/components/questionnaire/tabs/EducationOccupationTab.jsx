'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const EducationOccupationTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    highestEducationLevel: '',
    highestEducationLevelOther: '',
    employmentStatus: '',
    employmentStatusOther: '',
    occupation: '',
    occupationOther: '',
    industry: '',
    householdIncomeBracket: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch education occupation data on component mount
  useEffect(() => {
    const fetchEducationOccupation = async () => {
      setLoading(true);
      try {
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        const userId = userData._id;
        
        if (userId) {
          // TODO: Add API call when education occupation API is ready
          // const response = await getEducationOccupationById(userId);
          // if (response.status === 'success' && response.data) {
          //   const apiData = response.data;
          //   setFormData({
          //     highestEducationLevel: apiData.highestEducationLevel || '',
          //     highestEducationLevelOther: apiData.highestEducationLevelOther || '',
          //     employmentStatus: apiData.employmentStatus || '',
          //     employmentStatusOther: apiData.employmentStatusOther || '',
          //     occupation: apiData.occupation || '',
          //     occupationOther: apiData.occupationOther || '',
          //     industry: apiData.industry || '',
          //     householdIncomeBracket: apiData.householdIncomeBracket || ''
          //   });
          // }
        }
      } catch (error) {
        console.log('No education occupation found for user, using default values:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEducationOccupation();
  }, []);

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

    if (!formData.highestEducationLevel) {
      newErrors.highestEducationLevel = 'Highest education level is required';
    }

    if (!formData.employmentStatus) {
      newErrors.employmentStatus = 'Employment status is required';
    }

    if (!formData.occupation) {
      newErrors.occupation = 'Occupation is required';
    }

    if (!formData.householdIncomeBracket) {
      newErrors.householdIncomeBracket = 'Household income bracket is required';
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

  if (loading) {
    return (
      <div className="tab-pane fade show active" id="Three" role="tabpanel" aria-labelledby="Three-tab">
        <div className="plant_box">
          <h4 className="form_title">Education & <span>Occupation</span></h4>
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading your information...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tab-pane fade show active" id="Three" role="tabpanel" aria-labelledby="Three-tab">
      <div className="plant_box">
        <h4 className="form_title">Education & <span>Occupation</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Highest Education Level</label>
            <select 
              className={`form-select ${errors.highestEducationLevel ? 'is-invalid' : ''}`}
              name="highestEducationLevel"
              value={formData.highestEducationLevel}
              onChange={handleInputChange}
            >
              <option value="">Select Education Level</option>
              <option value="No formal education">No formal education</option>
              <option value="High school diploma / GED">High school diploma / GED</option>
              <option value="Vocational / Trade school">Vocational / Trade school</option>
              <option value="Some college, no degree">Some college, no degree</option>
              <option value="Associate's degree">Associate's degree</option>
              <option value="Bachelor's degree">Bachelor's degree</option>
              <option value="Master's degree">Master's degree</option>
              <option value="Doctorate / Professional degree">Doctorate / Professional degree</option>
              <option value="Other">Other</option>
            </select>
            {errors.highestEducationLevel && <p className="text-danger">{errors.highestEducationLevel}</p>}
            
            {formData.highestEducationLevel === 'Other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="highestEducationLevelOther" 
                  placeholder="Enter your education level"
                  value={formData.highestEducationLevelOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Employment Status</label>
            <select 
              className={`form-select ${errors.employmentStatus ? 'is-invalid' : ''}`}
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleInputChange}
            >
              <option value="">Select Employment Status</option>
              <option value="Full-time employed">Full-time employed</option>
              <option value="Part-time employed">Part-time employed</option>
              <option value="Self-employed">Self-employed</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Student">Student</option>
              <option value="Retired">Retired</option>
              <option value="Disabled / Not Working">Disabled / Not Working</option>
              <option value="Other">Other</option>
            </select>
            {errors.employmentStatus && <p className="text-danger">{errors.employmentStatus}</p>}
            
            {formData.employmentStatus === 'Other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="employmentStatusOther" 
                  placeholder="Enter your employment status"
                  value={formData.employmentStatusOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Occupation</label>
            <select 
              className={`form-select ${errors.occupation ? 'is-invalid' : ''}`}
              name="occupation"
              value={formData.occupation}
              onChange={handleInputChange}
            >
              <option value="">Select Occupation</option>
              <option value="Healthcare / Medical">Healthcare / Medical</option>
              <option value="Agriculture / Farming">Agriculture / Farming</option>
              <option value="Service Industry">Service Industry</option>
              <option value="Education / Teaching">Education / Teaching</option>
              <option value="Tech / IT / Engineering">Tech / IT / Engineering</option>
              <option value="Business / Finance / Administration">Business / Finance / Administration</option>
              <option value="Government / Public Service">Government / Public Service</option>
              <option value="Arts / Entertainment / Media">Arts / Entertainment / Media</option>
              <option value="Other">Other</option>
            </select>
            {errors.occupation && <p className="text-danger">{errors.occupation}</p>}
            
            {formData.occupation === 'Other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="occupationOther" 
                  placeholder="Enter your occupation"
                  value={formData.occupationOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Industry</label>
            <input 
              type="text" 
              className="form-control"
              name="industry"
              placeholder="Enter your industry" 
              value={formData.industry}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Household Income Bracket</label>
            <select 
              className={`form-select ${errors.householdIncomeBracket ? 'is-invalid' : ''}`}
              name="householdIncomeBracket"
              value={formData.householdIncomeBracket}
              onChange={handleInputChange}
            >
              <option value="">Select Income Bracket</option>
              <option value="<$25,000">Under $25,000</option>
              <option value="$25,000 - $50,000">$25,000 - $50,000</option>
              <option value="$50,001 - $75,000">$50,001 - $75,000</option>
              <option value="$75,001 - $100,000">$75,001 - $100,000</option>
              <option value="$100,001 - $150,000">$100,001 - $150,000</option>
              <option value="$150,001 - $200,000">$150,001 - $200,000</option>
              <option value="$200,001+">$200,001+</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
            {errors.householdIncomeBracket && <p className="text-danger">{errors.householdIncomeBracket}</p>}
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
