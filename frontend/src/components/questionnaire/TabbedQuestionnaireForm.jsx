'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BasicIdentityTab from './tabs/BasicIdentityTab';
import LocationHousingTab from './tabs/LocationHousingTab';
import EducationOccupationTab from './tabs/EducationOccupationTab';
import LifestyleHabitsTab from './tabs/LifestyleHabitsTab';
import DietNutritionTab from './tabs/DietNutritionTab';
import PlantInteractionTab from './tabs/PlantInteractionTab';
import SocialSubstanceTab from './tabs/SocialSubstanceTab';
import TechnologyAccessTab from './tabs/TechnologyAccessTab';
import FinalStepTab from './tabs/FinalStepTab';

const TabbedQuestionnaireForm = ({ currentTab, onTabChange }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(currentTab || 'One');
  const [completedTabs, setCompletedTabs] = useState(new Set());
  const [formData, setFormData] = useState({
    basicIdentity: {},
    locationHousing: {},
    educationOccupation: {},
    lifestyleHabits: {},
    dietNutrition: {},
    plantInteraction: {},
    socialSubstance: {},
    technologyAccess: {}
  });

  const tabs = [
    { id: 'One', title: 'Basic Identity', number: 1 },
    { id: 'Two', title: 'Location & Housing', number: 2 },
    { id: 'Three', title: 'Education & Occupation', number: 3 },
    { id: 'Four', title: 'Lifestyle & Daily Habits', number: 4 },
    { id: 'Five', title: 'Diet & Nutrition', number: 5 },
    { id: 'Six', title: 'Plant Interaction', number: 6 },
    { id: 'Seven', title: 'Social, Consumer & Substance Use Behavior', number: 7 },
    { id: 'Eight', title: 'Technology & Access', number: 8 },
    { id: 'Nine', title: 'Final Step – Completion', number: 9 }
  ];

  useEffect(() => {
    setActiveTab(currentTab);
  }, [currentTab]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    onTabChange(tabId);
  };

  const handleTabComplete = (tabId, data) => {
    setCompletedTabs(prev => new Set([...prev, tabId]));
    setFormData(prev => ({
      ...prev,
      [tabId.toLowerCase()]: data
    }));
  };

  const handleNextTab = (currentTabId, data) => {
    handleTabComplete(currentTabId, data);
    
    const currentIndex = tabs.findIndex(tab => tab.id === currentTabId);
    if (currentIndex < tabs.length - 1) {
      const nextTabId = tabs[currentIndex + 1].id;
      handleTabClick(nextTabId);
    }
  };

  const handlePreviousTab = (currentTabId) => {
    const currentIndex = tabs.findIndex(tab => tab.id === currentTabId);
    if (currentIndex > 0) {
      const prevTabId = tabs[currentIndex - 1].id;
      handleTabClick(prevTabId);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'One':
        return (
          <BasicIdentityTab 
            data={formData.basicIdentity}
            onNext={(data) => handleNextTab('One', data)}
            onPrevious={() => handlePreviousTab('One')}
          />
        );
      case 'Two':
        return (
          <LocationHousingTab 
            data={formData.locationHousing}
            onNext={(data) => handleNextTab('Two', data)}
            onPrevious={() => handlePreviousTab('Two')}
          />
        );
      case 'Three':
        return (
          <EducationOccupationTab 
            data={formData.educationOccupation}
            onNext={(data) => handleNextTab('Three', data)}
            onPrevious={() => handlePreviousTab('Three')}
          />
        );
      case 'Four':
        return (
          <LifestyleHabitsTab 
            data={formData.lifestyleHabits}
            onNext={(data) => handleNextTab('Four', data)}
            onPrevious={() => handlePreviousTab('Four')}
          />
        );
      case 'Five':
        return (
          <DietNutritionTab 
            data={formData.dietNutrition}
            onNext={(data) => handleNextTab('Five', data)}
            onPrevious={() => handlePreviousTab('Five')}
          />
        );
      case 'Six':
        return (
          <PlantInteractionTab 
            data={formData.plantInteraction}
            onNext={(data) => handleNextTab('Six', data)}
            onPrevious={() => handlePreviousTab('Six')}
          />
        );
      case 'Seven':
        return (
          <SocialSubstanceTab 
            data={formData.socialSubstance}
            onNext={(data) => handleNextTab('Seven', data)}
            onPrevious={() => handlePreviousTab('Seven')}
          />
        );
      case 'Eight':
        return (
          <TechnologyAccessTab 
            data={formData.technologyAccess}
            onNext={(data) => handleNextTab('Eight', data)}
            onPrevious={() => handlePreviousTab('Eight')}
          />
        );
      case 'Nine':
        return (
          <FinalStepTab 
            data={formData}
            onComplete={() => router.push('/dashboard')}
            onPrevious={() => handlePreviousTab('Nine')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="form_tab_two">
      {/* Tab Navigation */}
      <ul className="nav nav-tabs form_tab" id="myTab" role="tablist">
        {tabs.map((tab) => (
          <li key={tab.id} className="nav-item">
            <button
              className={`nav-link ${activeTab === tab.id ? 'active show' : ''}`}
              id={`${tab.id}-tab`}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              role="tab"
              aria-controls={tab.id}
              aria-selected={activeTab === tab.id}
            >
              <span>{tab.number}</span>
              {tab.title}
            </button>
          </li>
        ))}
      </ul>

      {/* Tab Content */}
      <div className="tab-content" id="myTabContent">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default TabbedQuestionnaireForm;
