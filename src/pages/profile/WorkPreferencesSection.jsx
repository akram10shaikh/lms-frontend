import { useEffect, useState } from 'react';
import ProfileModal, { SelectChevron } from './ProfileModal';
import {
  INDUSTRIES,
  readStoredJson,
  WORK_PREFERENCE_ROLES,
  writeStoredJson,
} from './profileStorage';

export default function WorkPreferencesSection() {
  const [showWorkPreferencesPopup, setShowWorkPreferencesPopup] = useState(false);
  const [preferredRole, setPreferredRole] = useState('');
  const [industry, setIndustry] = useState('');
  const [remoteWork, setRemoteWork] = useState('');
  const [savedWorkPreferences, setSavedWorkPreferences] = useState(null);

  useEffect(() => {
    const stored = readStoredJson('workPreferences');
    if (stored) {
      setSavedWorkPreferences(stored);
      setPreferredRole(stored.preferredRole || '');
      setIndustry(stored.industry || '');
      setRemoteWork(stored.remoteWork || '');
    }
  }, []);

  const saveWorkPreferences = () => {
    const workPreferencesData = { preferredRole, industry, remoteWork };
    setSavedWorkPreferences(workPreferencesData);
    setShowWorkPreferencesPopup(false);
    writeStoredJson('workPreferences', workPreferencesData);
  };

  return (
    <>
      <div className="pt-4">
        <p className="font-semibold text-base">Work Preferences</p>
        {savedWorkPreferences ? (
          <div className="pt-2">
            <p className="text-gray-600">Role: {savedWorkPreferences.preferredRole}</p>
            <p className="text-gray-600">Industry: {savedWorkPreferences.industry}</p>
            <p className="text-gray-600">Remote: {savedWorkPreferences.remoteWork}</p>
          </div>
        ) : (
          <p className="text-gray-600 pt-2">
            Let recruiters know what role you&apos;re looking for to make sure you find opportunities
            that are right for you.
          </p>
        )}
        <button
          type="button"
          className="text-blue-600 cursor-pointer pt-2 hover:text-blue-700"
          onClick={() => setShowWorkPreferencesPopup(true)}
        >
          + Add work preferences
        </button>
      </div>

      <ProfileModal
        isOpen={showWorkPreferencesPopup}
        onClose={() => setShowWorkPreferencesPopup(false)}
        title="Work preferences"
      >
        <h2 className="text-2xl font-bold text-gray-900 text-center">Work preferences</h2>
        <p className="text-center text-gray-500 mt-3">
          Let recruiters know what role you&apos;re looking for to make sure you find opportunities
          that are right for you.
        </p>

        <div className="mt-6">
          <label className="block text-base font-semibold text-gray-900 mb-2">
            What role are you looking for?
          </label>
          <div className="relative">
            <select
              value={preferredRole}
              onChange={(e) => setPreferredRole(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {WORK_PREFERENCE_ROLES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-base font-semibold text-gray-900 mb-2">Industry</label>
          <div className="relative">
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {INDUSTRIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-base font-semibold text-gray-900 mb-3">
            Are you open to working remotely?
          </label>
          <div className="flex gap-4">
            {['Yes', 'No'].map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 border border-gray-300 rounded-lg px-6 py-3 cursor-pointer hover:border-blue-500"
              >
                <input
                  type="radio"
                  name="remoteWork"
                  value={option}
                  checked={remoteWork === option}
                  onChange={(e) => setRemoteWork(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={() => setShowWorkPreferencesPopup(false)}
            className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveWorkPreferences}
            className="bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </ProfileModal>
    </>
  );
}
