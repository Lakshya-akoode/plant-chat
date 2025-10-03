'use client';

import { useState } from 'react';
import TabbedQuestionnaireForm from '../../components/questionnaire/TabbedQuestionnaireForm';
import Header from '../../components/common/formheader/Header';
import Footer from '../../components/common/footer/Footer';
import './MasterProfileQuestionnaire.css';

export default function MasterProfileQuestionnairePage() {
  const [currentTab, setCurrentTab] = useState('One');

  const handleTabChange = (tabId) => {
    setCurrentTab(tabId);
  };

  return (
    <>
      <Header />
      <main className="master_profile_questionnaire body_wrapper">
        <div className="container">
          <div className="plant_body plant_signup_fullwidth plant_signup_fullwidth_two d-flex">
            <div className="plant_full_fullwidth d-flex align-items-center justify-content-center">
              <TabbedQuestionnaireForm 
                currentTab={currentTab}
                onTabChange={handleTabChange}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
