'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const LocationHousingTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    country: '',
    state: '',
    city: '',
    zipCode: '',
    housingType: '',
    housingTypeOther: '',
    livingArrangement: '',
    livingArrangementOther: '',
    homeOwnership: '',
    householdSize: '',
    householdIncome: '',
    householdIncomeOther: ''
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
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.country) {
      newErrors.country = 'Country is required';
    }

    if (!formData.state) {
      newErrors.state = 'State/Province is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP/Postal code is required';
    }

    if (!formData.housingType) {
      newErrors.housingType = 'Housing type is required';
    }

    if (!formData.livingArrangement) {
      newErrors.livingArrangement = 'Living arrangement is required';
    }

    if (!formData.homeOwnership) {
      newErrors.homeOwnership = 'Home ownership is required';
    }

    if (!formData.householdSize) {
      newErrors.householdSize = 'Household size is required';
    }

    if (!formData.householdIncome) {
      newErrors.householdIncome = 'Household income is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext(formData);
      toast.success('Location & Housing information saved!');
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const housingTypeOptions = [
    'Single-family house',
    'Apartment/Condo',
    'Townhouse',
    'Mobile home',
    'Duplex',
    'Other'
  ];

  const livingArrangementOptions = [
    'Alone',
    'With spouse/partner',
    'With family',
    'With roommates',
    'With friends',
    'Other'
  ];

  const homeOwnershipOptions = [
    'Own (with mortgage)',
    'Own (without mortgage)',
    'Rent',
    'Live with family/friends',
    'Other'
  ];

  const householdSizeOptions = [
    '1 person',
    '2 people',
    '3 people',
    '4 people',
    '5 people',
    '6+ people'
  ];

  const householdIncomeOptions = [
    'Under $25,000',
    '$25,000 - $49,999',
    '$50,000 - $74,999',
    '$75,000 - $99,999',
    '$100,000 - $149,999',
    '$150,000 - $199,999',
    '$200,000+',
    'Prefer not to say'
  ];

  return (
    <div className="tab-pane fade show active" id="Two" role="tabpanel" aria-labelledby="Two-tab">
      <div className="plant_box">
        <h4 className="form_title">Location & <span>Housing</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Country</label>
            <select 
              className={`form-select ${errors.country ? 'is-invalid' : ''}`}
              name="country"
              value={formData.country}
              onChange={handleInputChange}
            >
              <option value="">Select Country</option>
              <option value="USA">United States</option>
              <option value="India">India</option>
              <option value="Canada">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Other">Other</option>
            </select>
            {errors.country && <p className="text-danger">{errors.country}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">State / Province</label>
            <select 
              className={`form-select ${errors.state ? 'is-invalid' : ''}`}
              name="state"
              value={formData.state}
              onChange={handleInputChange}
            >
              <option value="">Select State / Province</option>
              <option value="haryana">Haryana</option>
              <option value="delhi">Delhi</option>
              <option value="punjab">Punjab</option>
              <option value="rajastan">Rajastan</option>
              <option value="uttar pradesh">Uttar Pradesh</option>
              <option value="other">Other</option>
              {/* Add state options based on country selection */}
            </select>
            {errors.state && <p className="text-danger">{errors.state}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">City</label>
            <input 
              type="text" 
              className={`form-control ${errors.city ? 'is-invalid' : ''}`}
              name="city"
              placeholder="Enter City" 
              value={formData.city}
              onChange={handleInputChange}
            />
            {errors.city && <p className="text-danger">{errors.city}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">ZIP / Postal Code</label>
            <input 
              type="text" 
              className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
              name="zipCode"
              placeholder="Enter ZIP/Postal Code" 
              value={formData.zipCode}
              onChange={handleInputChange}
            />
            {errors.zipCode && <p className="text-danger">{errors.zipCode}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Housing Type</label>
            <select 
              className={`form-select ${errors.housingType ? 'is-invalid' : ''}`}
              name="housingType"
              value={formData.housingType}
              onChange={handleInputChange}
            >
              <option value="">Select Housing Type</option>
              {housingTypeOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.housingType && <p className="text-danger">{errors.housingType}</p>}
            
            {formData.housingType === 'Other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="housingTypeOther" 
                  placeholder="Enter housing type"
                  value={formData.housingTypeOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Living Arrangement</label>
            <select 
              className={`form-select ${errors.livingArrangement ? 'is-invalid' : ''}`}
              name="livingArrangement"
              value={formData.livingArrangement}
              onChange={handleInputChange}
            >
              <option value="">Select Living Arrangement</option>
              {livingArrangementOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.livingArrangement && <p className="text-danger">{errors.livingArrangement}</p>}
            
            {formData.livingArrangement === 'Other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="livingArrangementOther" 
                  placeholder="Enter living arrangement"
                  value={formData.livingArrangementOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Home Ownership</label>
            <select 
              className={`form-select ${errors.homeOwnership ? 'is-invalid' : ''}`}
              name="homeOwnership"
              value={formData.homeOwnership}
              onChange={handleInputChange}
            >
              <option value="">Select Home Ownership</option>
              {homeOwnershipOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.homeOwnership && <p className="text-danger">{errors.homeOwnership}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Household Size</label>
            <select 
              className={`form-select ${errors.householdSize ? 'is-invalid' : ''}`}
              name="householdSize"
              value={formData.householdSize}
              onChange={handleInputChange}
            >
              <option value="">Select Household Size</option>
              {householdSizeOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.householdSize && <p className="text-danger">{errors.householdSize}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Household Income</label>
            <select 
              className={`form-select ${errors.householdIncome ? 'is-invalid' : ''}`}
              name="householdIncome"
              value={formData.householdIncome}
              onChange={handleInputChange}
            >
              <option value="">Select Household Income</option>
              {householdIncomeOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.householdIncome && <p className="text-danger">{errors.householdIncome}</p>}
          </div>

          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button type="button" className="btn-default prev_tab" onClick={onPrevious}>
                  <i className="arrow_left"></i> Previous
                </button>
                <button type="submit" className="btn-default next_tab">
                  Next to Education & Occupation <i className="arrow_right"></i>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LocationHousingTab;
