import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import ProfileModal, { SelectChevron } from './ProfileModal';
import { DEGREES, INSTITUTIONS, readStoredJson, writeStoredJson } from './profileStorage';

export default function EducationSection({ onError }) {
  const [institution, setInstitution] = useState('');
  const [degree, setDegree] = useState('');
  const [savedEducation, setSavedEducation] = useState(null);
  const [showEducationPopup, setShowEducationPopup] = useState(false);
  const [isEditEducation, setIsEditEducation] = useState(false);

  useEffect(() => {
    const storedEducation = readStoredJson('education');
    if (storedEducation) {
      setSavedEducation(storedEducation);
    }
  }, []);

  const openAddEducation = () => {
    setIsEditEducation(false);
    setShowEducationPopup(true);
  };

  const saveEducation = () => {
    if (!institution || !degree) {
      onError('Please fill all required fields.');
      return;
    }
    onError('');

    const educationData = {
      institution,
      degree,
      start: savedEducation?.start || '',
      end: savedEducation?.end || 'Present',
    };

    setSavedEducation(educationData);
    setShowEducationPopup(false);
    writeStoredJson('education', educationData);
  };

  const editEducation = () => {
    if (!savedEducation) return;
    setInstitution(savedEducation.institution || '');
    setDegree(savedEducation.degree || '');
    setIsEditEducation(true);
    setShowEducationPopup(true);
  };

  return (
    <>
      <div className="h-auto lg:w-[800px] rounded-xl p-6 border border-gray-200 shadow-sm bg-white relative">
        <div className="flex justify-between items-start">
          <h1 className="text-xl font-bold text-gray-900">Education</h1>
          {savedEducation && (
            <button
              type="button"
              aria-label="Edit education"
              onClick={editEducation}
              className="text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faPen} className="text-sm" />
            </button>
          )}
        </div>

        {savedEducation ? (
          <div className="mt-3">
            <p className="font-medium text-gray-800">
              ({savedEducation.institution.split(' ')[0]}) {savedEducation.institution}
            </p>
            <p className="text-sm text-gray-500">
              {savedEducation.degree}, graduated {savedEducation.end}
            </p>
            {savedEducation.start && (
              <p className="text-sm text-gray-500 mt-2">
                {savedEducation.start} - {savedEducation.end}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-3">
            <p className="font-medium text-gray-800">
              (UTESA )Universidad Tecnológica de Santiago
            </p>
            <p className="text-sm text-gray-500">
              Bachelor&apos;s degree in Computer Science , graduated June 2022
            </p>
            <p className="text-sm text-gray-500 mt-2">June 2018- June 2022</p>
          </div>
        )}

        <button
          type="button"
          className="text-blue-600 cursor-pointer pt-3 text-sm font-medium hover:text-blue-700"
          onClick={openAddEducation}
        >
          + Add Education
        </button>
      </div>

      <ProfileModal
        isOpen={showEducationPopup}
        onClose={() => setShowEducationPopup(false)}
        title="Education"
      >
        <h2 className="text-2xl font-bold text-gray-900 text-center">Education</h2>
        <p className="text-center text-gray-500 mt-3 leading-relaxed">
          Add your educational background to let employers know where you studied or are currently
          studying. Even if you didn&apos;t finish, it&apos;s important to include it here. And if
          you&apos;ve earned a college degree, you don&apos;t need to add your high school/GED. All
          fields are optional.
        </p>

        <div className="mt-6">
          <label className="block text-base font-semibold text-gray-900 mb-2">
            Name of institution
          </label>
          <div className="relative">
            <select
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {INSTITUTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-base font-semibold text-gray-900 mb-2">Degree</label>
          <div className="relative">
            <select
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {DEGREES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={() => setShowEducationPopup(false)}
            className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveEducation}
            className="bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            {isEditEducation ? 'Update' : 'Save'}
          </button>
        </div>
      </ProfileModal>
    </>
  );
}
