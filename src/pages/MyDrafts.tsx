import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DraftManager } from '../components/business/DraftManager';
import { Button } from '../components/ui/Button';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { messages } from '../i18n/messages';


const MyDrafts: React.FC = () => {
  const navigate = useNavigate();

  const handleCreateNewProject = () => {
    navigate('/project-registration');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Header */}
        <NavigationHeader
          showBack={true}
        />

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{messages.drafts.title}</h1>
            <p className="text-gray-600 mt-2">
              {messages.drafts.manage}
            </p>
          </div>
          
          <Button
            onClick={handleCreateNewProject}
            variant="primary"
            className="flex items-center space-x-2"
          >
            <span>➕</span>
            <span>{messages.drafts.newProject}</span>
          </Button>
        </div>

        {/* Draft Manager */}
        <DraftManager />

        {/* Help Section */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            {messages.drafts.tips.title}
          </h3>
          <ul className="text-blue-700 space-y-2 text-sm">
            <li>• {messages.drafts.tips.autoSave}</li>
            <li>• {messages.drafts.tips.editAnytime}</li>
            <li>• {messages.drafts.tips.submitWhenReady}</li>
            <li>• {messages.drafts.tips.noEditAfterSubmit}</li>
            <li>• {messages.drafts.tips.savedIndefinitely}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MyDrafts;