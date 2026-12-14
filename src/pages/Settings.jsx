import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import AfterNavbar from '../components/AfterLoginNavbar';
import useIsMobile from '../hooks/useIsMobile';
import SettingsSidebar from './settings/SettingsSidebar';
import SettingsAccordionContent from './settings/SettingsAccordionContent';
import { SETTINGS_SECTIONS } from './settings/settingsData';
import './settings/Settings.css';

const Settings = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('account');
  const isMobile = useIsMobile(769);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  const toggleSection = (sectionId) => {
    setExpandedSection((prev) => (prev === sectionId ? null : sectionId));
  };

  return (
    <div className="settings-page-wrapper">
      <AfterNavbar />

      <div className="settings-main-container">
        <SettingsSidebar
          isMobile={isMobile}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          activeItem={activeItem}
          onSelectItem={setActiveItem}
        />

        <main className="settings-content">
          <div className="settings-container">
            {SETTINGS_SECTIONS.map((section) => {
              const isExpanded = expandedSection === section.id;
              return (
                <div key={section.id} className="settings-card">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    className="settings-header"
                    onClick={() => toggleSection(section.id)}
                  >
                    <span className="settings-title">{section.title}</span>
                    <FontAwesomeIcon
                      icon={isExpanded ? faChevronUp : faChevronDown}
                      className="settings-chevron-icon"
                    />
                  </button>

                  {isExpanded && (
                    <div className="settings-body">
                      <SettingsAccordionContent sectionId={section.id} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
