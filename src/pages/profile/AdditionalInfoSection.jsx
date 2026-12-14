import { useEffect, useState } from 'react';
import ProfileModal, { SelectChevron } from './ProfileModal';
import { LINK_PLATFORMS, readStoredJson, writeStoredJson } from './profileStorage';

export default function AdditionalInfoSection({ onError }) {
  const [showAdditionalInfoPopup, setShowAdditionalInfoPopup] = useState(false);
  const [resumeName, setResumeName] = useState('');
  const [additionalLinks, setAdditionalLinks] = useState([{ platform: 'LinkedIn', url: '' }]);
  const [savedAdditionalInfo, setSavedAdditionalInfo] = useState(null);

  useEffect(() => {
    const data = readStoredJson('additionalInfo');
    if (data) {
      setSavedAdditionalInfo(data);
      if (data.resumeName) setResumeName(data.resumeName);
      if (data.additionalLinks?.length) setAdditionalLinks(data.additionalLinks);
    }
  }, []);

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      onError('Please upload a PDF file only.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      onError('File size must be less than 5MB.');
      return;
    }
    onError('');
    setResumeName(file.name);
  };

  const addNewLink = () => {
    if (additionalLinks.length < 5) {
      setAdditionalLinks((prev) => [...prev, { platform: 'LinkedIn', url: '' }]);
    }
  };

  const updateLink = (index, field, value) => {
    setAdditionalLinks((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const saveAdditionalInfo = () => {
    const additionalInfoData = {
      resumeName,
      additionalLinks: additionalLinks.filter((link) => link.url),
    };
    setSavedAdditionalInfo(additionalInfoData);
    setShowAdditionalInfoPopup(false);
    writeStoredJson('additionalInfo', additionalInfoData);
  };

  return (
    <>
      <div className="pt-4">
        <p className="font-semibold text-base">Additional Info</p>
        {savedAdditionalInfo ? (
          <div className="pt-2">
            {savedAdditionalInfo.resumeName && (
              <p className="text-gray-600">Resume: {savedAdditionalInfo.resumeName}</p>
            )}
            {savedAdditionalInfo.additionalLinks?.map((link, index) => (
              <p key={index} className="text-gray-600">
                {link.platform}: {link.url}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 pt-2">
            Help employers get to know you better by adding other links and describing what makes
            you a great candidate.
          </p>
        )}
        <button
          type="button"
          className="text-blue-600 cursor-pointer pt-2 hover:text-blue-700"
          onClick={() => setShowAdditionalInfoPopup(true)}
        >
          + Add additional info
        </button>
      </div>

      <ProfileModal
        isOpen={showAdditionalInfoPopup}
        onClose={() => setShowAdditionalInfoPopup(false)}
        title="Additional info"
        panelClassName="bg-white shadow-lg rounded-2xl p-8 w-full max-w-[550px] mx-auto relative max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-2xl font-bold text-gray-900 text-center">Additional info</h2>
        <p className="text-center text-gray-500 mt-3">
          Help employers get to know you better by adding other links and describing what makes you
          a great candidate.
        </p>

        <div className="mt-6">
          <label className="block text-base font-semibold text-gray-900 mb-2">Resume</label>
          <p className="text-sm text-gray-500 mb-3">
            Have a resume ready? Add it here to make it easy for employers to view it.
          </p>

          <label className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-blue-700 text-sm">
            Upload resume
            <input type="file" accept=".pdf" onChange={handleResumeUpload} className="hidden" />
          </label>

          {resumeName && <p className="text-sm text-green-600 mt-2">✓ {resumeName}</p>}

          <p className="text-xs text-gray-400 mt-2">Maximum size of 5MB. PDF files only.</p>
        </div>

        <div className="mt-6">
          <label className="block text-base font-semibold text-gray-900 mb-2">
            Additional links
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Already have a LinkedIn profile, GitHub account, or personal portfolio? Add up to 5
            links to make it easier for employers to view your work.
          </p>

          {additionalLinks.map((link, index) => (
            <div key={index} className="flex gap-3 mb-3">
              <div className="relative w-1/3">
                <select
                  value={link.platform}
                  onChange={(e) => updateLink(index, 'platform', e.target.value)}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 appearance-none bg-white"
                >
                  {LINK_PLATFORMS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <SelectChevron sizeClass="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="http://"
                value={link.url}
                onChange={(e) => updateLink(index, 'url', e.target.value)}
                className="flex-1 border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}

          {additionalLinks.length < 5 && (
            <button
              type="button"
              className="text-blue-600 cursor-pointer text-sm font-medium hover:text-blue-700"
              onClick={addNewLink}
            >
              + Add
            </button>
          )}
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={() => setShowAdditionalInfoPopup(false)}
            className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveAdditionalInfo}
            className="bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </ProfileModal>
    </>
  );
}
