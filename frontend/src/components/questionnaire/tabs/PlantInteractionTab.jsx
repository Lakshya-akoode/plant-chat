'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const PlantInteractionTab = ({ data, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    extractType: '',
    extractTypeOther: '',
    doseSizeAndFrequency: '',
    purpose: '',
    purposeOther: '',
    preuseSymptoms: '',
    preuseSymptomsOther: '',
    postuseSymptoms: '',
    postuseSymptomsOther: '',
    beforeAfterDeltaScores: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch plant interaction data on component mount
  useEffect(() => {
    const fetchPlantInteraction = async () => {
      setLoading(true);
      try {
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        const userId = userData._id;
        
        if (userId) {
          // TODO: Add API call when plant interaction API is ready
          // const response = await getPlantInteractionById(userId);
          // if (response.status === 'success' && response.data) {
          //   const apiData = response.data;
          //   setFormData({
          //     extractType: apiData.extractType || '',
          //     extractTypeOther: apiData.extractTypeOther || '',
          //     doseSizeAndFrequency: apiData.doseSizeAndFrequency || '',
          //     purpose: apiData.purpose || '',
          //     purposeOther: apiData.purposeOther || '',
          //     preuseSymptoms: apiData.preuseSymptoms || '',
          //     preuseSymptomsOther: apiData.preuseSymptomsOther || '',
          //     postuseSymptoms: apiData.postuseSymptoms || '',
          //     postuseSymptomsOther: apiData.postuseSymptomsOther || '',
          //     beforeAfterDeltaScores: apiData.beforeAfterDeltaScores || ''
          //   });
          // }
        }
      } catch (error) {
        console.log('No plant interaction found for user, using default values:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlantInteraction();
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

    if (!formData.extractType) {
      newErrors.extractType = 'Extract type is required';
    }

    if (!formData.doseSizeAndFrequency) {
      newErrors.doseSizeAndFrequency = 'Dose size and frequency is required';
    }

    if (!formData.purpose) {
      newErrors.purpose = 'Purpose is required';
    }

    if (!formData.preuseSymptoms) {
      newErrors.preuseSymptoms = 'Pre-use symptoms is required';
    }

    if (!formData.postuseSymptoms) {
      newErrors.postuseSymptoms = 'Post-use symptoms is required';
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

  if (loading) {
    return (
      <div className="tab-pane fade show active" id="Six" role="tabpanel" aria-labelledby="Six-tab">
        <div className="plant_box">
          <h4 className="form_title">Plant <span>Interaction</span></h4>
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
    <div className="tab-pane fade show active" id="Six" role="tabpanel" aria-labelledby="Six-tab">
      <div className="plant_box">
        <h4 className="form_title">Plant <span>Interaction</span></h4>
        <form onSubmit={handleSubmit} className="signup_form row">
          <div className="form-group col-md-6">
            <label className="input_title">Extract Type</label>
            <select 
              className={`form-select ${errors.extractType ? 'is-invalid' : ''}`}
              name="extractType"
              value={formData.extractType}
              onChange={handleInputChange}
            >
              <option value="">Select Extract Type</option>
              <option value="plant extract">Plant extract</option>
              <option value="cannabis tincture">Cannabis tincture</option>
              <option value="CBD oil">CBD oil</option>
              <option value="mushroom extract">Mushroom extract</option>
              <option value="turmeric">Turmeric</option>
              <option value="other">Other</option>
            </select>
            {errors.extractType && <p className="text-danger">{errors.extractType}</p>}
            
            {formData.extractType === 'other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="extractTypeOther" 
                  placeholder="Enter extract type"
                  value={formData.extractTypeOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Dose Size and Frequency</label>
            <input 
              type="text"
              className={`form-control ${errors.doseSizeAndFrequency ? 'is-invalid' : ''}`}
              name="doseSizeAndFrequency"
              placeholder="e.g., 10mg daily, 1 teaspoon twice a day"
              value={formData.doseSizeAndFrequency}
              onChange={handleInputChange}
            />
            {errors.doseSizeAndFrequency && <p className="text-danger">{errors.doseSizeAndFrequency}</p>}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Purpose</label>
            <select 
              className={`form-select ${errors.purpose ? 'is-invalid' : ''}`}
              name="purpose"
              value={formData.purpose}
              onChange={handleInputChange}
            >
              <option value="">Select Purpose</option>
              <option value="recreation">Recreation</option>
              <option value="stress">Stress relief</option>
              <option value="focus">Focus enhancement</option>
              <option value="sleep">Sleep improvement</option>
              <option value="wellness">General wellness</option>
              <option value="other">Other</option>
            </select>
            {errors.purpose && <p className="text-danger">{errors.purpose}</p>}
            
            {formData.purpose === 'other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="purposeOther" 
                  placeholder="Enter purpose"
                  value={formData.purposeOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Pre-use Symptoms</label>
            <select 
              className={`form-select ${errors.preuseSymptoms ? 'is-invalid' : ''}`}
              name="preuseSymptoms"
              value={formData.preuseSymptoms}
              onChange={handleInputChange}
            >
              <option value="">Select Pre-use Symptoms</option>
              <option value="mood">Mood issues</option>
              <option value="pain">Pain</option>
              <option value="energy">Low energy</option>
              <option value="lack of focus">Lack of focus</option>
              <option value="other">Other</option>
            </select>
            {errors.preuseSymptoms && <p className="text-danger">{errors.preuseSymptoms}</p>}
            
            {formData.preuseSymptoms === 'other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="preuseSymptomsOther" 
                  placeholder="Enter pre-use symptoms"
                  value={formData.preuseSymptomsOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Post-use Symptoms</label>
            <select 
              className={`form-select ${errors.postuseSymptoms ? 'is-invalid' : ''}`}
              name="postuseSymptoms"
              value={formData.postuseSymptoms}
              onChange={handleInputChange}
            >
              <option value="">Select Post-use Symptoms</option>
              <option value="relieved">Relieved</option>
              <option value="somewhat">Somewhat relieved</option>
              <option value="didn't work">Didn't work</option>
              <option value="other">Other</option>
            </select>
            {errors.postuseSymptoms && <p className="text-danger">{errors.postuseSymptoms}</p>}
            
            {formData.postuseSymptoms === 'other' && (
              <div className="mb-3 mt-2">
                <label className="form-label">Please specify</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="postuseSymptomsOther" 
                  placeholder="Enter post-use symptoms"
                  value={formData.postuseSymptomsOther}
                  onChange={handleInputChange}
                />
              </div>
            )}
          </div>

          <div className="form-group col-md-6">
            <label className="input_title">Before/After Delta Scores</label>
            <input 
              type="text"
              className="form-control"
              name="beforeAfterDeltaScores"
              placeholder="e.g., Pain: 8/10 → 3/10, Energy: Low → High"
              value={formData.beforeAfterDeltaScores}
              onChange={handleInputChange}
            />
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
