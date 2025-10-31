'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const FinalStepTab = ({ data, onComplete, onPrevious }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    // Data is passed from parent, so we can set loading to false immediately
    // setLoading(false);
    console.log("data.educationOccupation.educationOccupationCompleted");
    console.log(data);
    console.log(data.educationOccupation.educationOccupationCompleted);
  }, [data]);
  const handleComplete = async () => {
    setLoading(true);
    
    try {
      // Here you would typically submit all the form data to your backend
      console.log('Complete questionnaire data:', data);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 
      console.log("data")
      console.log(data)
      console.log(data.basicIdentity)
        if(data.basicIdentity.basicIdentityCompleted){  // true
          if(data.locationHousing.locationHousingCompleted){
            if(data.educationOccupation.educationOccupationCompleted){ // true
              if(data.lifestyleHabits.LifestyleAndDailyHabitsCompleted){
                if(data.dietNutrition.dietNutritionCompleted){
                  if(data.plantInteraction.plantInteractionCompleted){ // true
                    if(data.socialSubstance.socialConsumerSubstanceUseCompleted){
                      if(data.technologyAccess.technologyAndAccessCompleted){
                      toast.success('Questionnaire completed successfully!');
                      onComplete();
                      router.push('/dashboard');
                    } else {
                      toast.error('Please complete the Technology & Access section.');
                    }
                  } else {
                    toast.error('Please complete the Social, Consumer & Substance Use Behavior section.');
                  }
                } else {
                  toast.error('Please complete the Plant Interaction section.');
                }
                  
                } else {
                  toast.error('Please complete the Diet & Nutrition section.');
                }
              } else {
                toast.error('Please complete the Lifestyle & Daily Habits section.');
              }
            } else {
              toast.error('Please complete the Education & Occupation section.');
            }
          } else {
            toast.error('Please complete the Location & Housing section.');
          }      
                      
      }
      else {
        toast.error('Please complete the Basic Identity section.');
      }
    } catch (error) {
      console.error('Error completing questionnaire:', error);
      toast.error('Failed to complete questionnaire. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tab-pane fade show active" id="Nine" role="tabpanel" aria-labelledby="Nine-tab">
      <div className="plant_box">
        <h4 className="form_title">Final Step – <span>Completion</span></h4>
        
        <div className="completion-content">
          <div className="text-center mb-4">
            <h5>Congratulations!</h5>
            <p>You have completed all sections of the Plant Chat questionnaire.</p>
          </div>

          <div className="summary-section">
            <h6>Sections Completed:</h6>
            <ul className="list-unstyled">
              <li>✅ Basic Identity</li>
              <li>✅ Location & Housing</li>
              <li>✅ Education & Occupation</li>
              <li>✅ Lifestyle & Daily Habits</li>
              <li>✅ Diet & Nutrition</li>
              <li>✅ Plant Interaction</li>
              <li>✅ Social, Consumer & Substance Use Behavior</li>
              <li>✅ Technology & Access</li>
            </ul>
          </div>

          <div className="text-center mt-4">
            <p>Thank you for providing this information. This will help us personalize your Plant Chat experience.</p>
          </div>
        </div>

        <div className="col-12">
          <div className="form-group plant-mg-top-20">
            <div className="plant-forms__button">
              <button 
                type="button" 
                className="btn-default prev_tab" 
                onClick={() => onPrevious(data)}
                disabled={loading}
              >
                <i className="fa-solid fa-arrow-left"></i> Previous
              </button>
              <button 
                type="button" 
                className="btn-default next_tab" 
                onClick={handleComplete}
                disabled={loading}
              >
                {loading ? 'Completing...' : 'Complete Questionnaire'} <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalStepTab;
