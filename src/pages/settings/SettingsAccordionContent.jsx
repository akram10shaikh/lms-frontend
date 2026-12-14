import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { TIME_ZONES, LANGUAGES, CONNECTED_DEVICES } from './settingsData';

const AccountSection = () => (
  <div className="settings-section-content">
    <div className="settings-form-row">
      <div className="settings-form-group">
        <label className="settings-label">Full Name</label>
        <input type="text" placeholder="Enter your full name" className="settings-input" />
      </div>
      <div className="settings-form-group">
        <label className="settings-label">Email</label>
        <input type="email" placeholder="Enter your email address" className="settings-input" />
      </div>
    </div>

    <div className="settings-form-row">
      <div className="settings-form-group">
        <label className="settings-label">Time zone</label>
        <div className="settings-select-wrapper">
          <select className="settings-select">
            <option value="">Select your time zone</option>
            {TIME_ZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
          <FontAwesomeIcon icon={faChevronDown} className="settings-select-icon" />
        </div>
      </div>

      <div className="settings-form-group">
        <label className="settings-label">Language</label>
        <div className="settings-select-wrapper">
          <select className="settings-select">
            <option value="">Select your preferred language</option>
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          <FontAwesomeIcon icon={faChevronDown} className="settings-select-icon" />
        </div>
      </div>
    </div>

    <button type="button" className="settings-btn-outline settings-btn-outline--spaced">
      Save details
    </button>
  </div>
);

const PasswordSection = () => (
  <div className="settings-section-content">
    <div className="settings-form-group">
      <label className="settings-label">Current Password</label>
      <input type="password" placeholder="Enter current password" className="settings-input" />
    </div>
    <div className="settings-form-group">
      <label className="settings-label">New Password</label>
      <input type="password" placeholder="Enter new password" className="settings-input" />
    </div>
    <div className="settings-form-group">
      <label className="settings-label">Confirm New Password</label>
      <input type="password" placeholder="Confirm new password" className="settings-input" />
    </div>
    <button type="button" className="settings-btn-primary">
      Update Password
    </button>
  </div>
);

const ConnectedDevicesSection = () => (
  <div className="settings-section-content">
    <p className="settings-description">Manage devices that are currently logged into your account.</p>
    {CONNECTED_DEVICES.map((device) => (
      <div key={device.id} className="settings-device-item">
        <div>
          <p className="settings-device-name">{device.name}</p>
          <p className="settings-device-info">Last active: {device.lastActive}</p>
        </div>
        <button type="button" className="settings-btn-remove">
          Remove
        </button>
      </div>
    ))}
  </div>
);

const SettingsAccordionContent = ({ sectionId }) => {
  switch (sectionId) {
    case 'account':
      return <AccountSection />;
    case 'nameVerification':
      return (
        <div className="settings-section-content">
          <p className="settings-description">
            Your name, Adam R, is verified. This is the name that will appear on your certificates.
          </p>
          <button type="button" className="settings-btn-outline">
            Request name change
          </button>
        </div>
      );
    case 'password':
      return <PasswordSection />;
    case 'twoFactor':
      return (
        <div className="settings-section-content">
          <p className="settings-description">
            Add an extra layer of security to your account by enabling two-factor authentication.
          </p>
          <div className="settings-toggle-row">
            <span>Enable Two-Factor Authentication</span>
            <label className="settings-toggle">
              <input type="checkbox" className="settings-toggle-input" />
              <span className="settings-toggle-slider" />
            </label>
          </div>
        </div>
      );
    case 'connectedDevices':
      return <ConnectedDevicesSection />;
    case 'organization':
      return (
        <div className="settings-section-content">
          <p className="settings-description">
            Link your account to an organization for enterprise features.
          </p>
          <button type="button" className="settings-btn-primary">
            Join Organization
          </button>
        </div>
      );
    case 'deleteAccount':
      return (
        <div className="settings-section-content">
          <p className="settings-warning-text">
            Warning: This action is permanent and cannot be undone. All your data will be deleted.
          </p>
          <button type="button" className="settings-btn-danger">
            Delete My Account
          </button>
        </div>
      );
    case 'learnerData':
      return (
        <div className="settings-section-content">
          <p className="settings-description">
            Download a report of all your learning data and progress.
          </p>
          <button type="button" className="settings-btn-primary">
            Download Report
          </button>
        </div>
      );
    default:
      return null;
  }
};

export default SettingsAccordionContent;
