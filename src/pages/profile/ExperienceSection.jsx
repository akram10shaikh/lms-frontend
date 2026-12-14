import { useEffect, useState } from 'react';
import ProfileModal, { SelectChevron } from './ProfileModal';
import {
  COMPANIES,
  EXPERIENCE_ROLES,
  getRecentYears,
  MONTHS,
  readStoredJson,
  removeStoredKey,
  writeStoredJson,
} from './profileStorage';

export default function ExperienceSection({ onError }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [startMonth, setStartMonth] = useState('');
  const [startYear, setStartYear] = useState('');
  const [endMonth, setEndMonth] = useState('');
  const [endYear, setEndYear] = useState('');
  const [savedExperience, setSavedExperience] = useState(null);
  const [showWorkPopup, setShowWorkPopup] = useState(false);
  const [isEditExperience, setIsEditExperience] = useState(false);

  const years = getRecentYears();

  useEffect(() => {
    const storedExperience = readStoredJson('experience');
    if (storedExperience) {
      setSavedExperience(storedExperience);
    }
  }, []);

  const openAddExperience = () => {
    setIsEditExperience(false);
    setShowWorkPopup(true);
  };

  const saveExperience = () => {
    if (!company || !role || !startMonth || !startYear) {
      onError('Please fill all fields.');
      return;
    }
    onError('');

    const experienceData = {
      company,
      role,
      start: `${startMonth} ${startYear}`,
      end: endMonth && endYear ? `${endMonth} ${endYear}` : 'Present',
    };

    setSavedExperience(experienceData);
    setShowWorkPopup(false);
    writeStoredJson('experience', experienceData);
  };

  const editExperience = () => {
    if (!savedExperience) return;

    setCompany(savedExperience.company || '');
    setRole(savedExperience.role || '');

    const [sMonth = '', sYear = ''] = (savedExperience.start || '').split(' ');
    const [eMonth = '', eYear = ''] =
      savedExperience.end && savedExperience.end !== 'Present'
        ? savedExperience.end.split(' ')
        : ['', ''];

    setStartMonth(sMonth);
    setStartYear(sYear);
    setEndMonth(eMonth);
    setEndYear(eYear);
    setIsEditExperience(true);
    setShowWorkPopup(true);
  };

  const deleteExperience = () => {
    if (window.confirm('Are you sure you want to delete?')) {
      setSavedExperience(null);
      removeStoredKey('experience');
    }
  };

  return (
    <>
      <div className="h-auto lg:w-[800px] rounded-xl p-6 border border-gray-200 shadow-sm bg-white">
        <h1 className="text-xl font-bold text-gray-900">Experience</h1>

        {savedExperience ? (
          <div className="mt-3">
            <p className="font-medium text-gray-800">{savedExperience.company}</p>
            <p className="text-sm text-gray-600">{savedExperience.role}</p>
            <p className="text-sm text-gray-500 mt-1">
              {savedExperience.start} - {savedExperience.end}
            </p>

            <div className="flex gap-3 mt-3">
              <button
                type="button"
                onClick={editExperience}
                className="text-sm text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={deleteExperience}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-2">
            <p className="font-medium text-gray-800">Work History</p>
            <p className="text-sm text-gray-500 mt-1">
              Add your past work experience here. If you&apos;re just starting out, you can add
              internships or volunteer experience instead.
            </p>
          </div>
        )}

        <button
          type="button"
          className="text-blue-600 cursor-pointer pt-3 text-sm font-medium hover:text-blue-700"
          onClick={openAddExperience}
        >
          + Add work experiences
        </button>
      </div>

      <ProfileModal
        isOpen={showWorkPopup}
        onClose={() => setShowWorkPopup(false)}
        title="Work experience"
      >
        <h2 className="text-2xl font-bold text-gray-900 text-center">Work experience</h2>
        <p className="text-center text-gray-500 mt-2">
          Add your past work experience. If you&apos;re just starting out,
          <br />
          you can add internships or volunteer experience instead.
        </p>

        <div className="mt-6">
          <label className="block text-base font-semibold text-gray-900 mb-2">
            Name of institution
          </label>
          <div className="relative">
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {COMPANIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-base font-semibold text-gray-900 mb-2">Role/Job title</label>
          <div className="relative">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="" />
              {EXPERIENCE_ROLES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-base font-semibold text-gray-900 mb-2">Start date</label>
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Months</p>
              <div className="relative">
                <select
                  value={startMonth}
                  onChange={(e) => setStartMonth(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white text-gray-500"
                >
                  <option value="">Select months</option>
                  {MONTHS.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Year</p>
              <div className="relative">
                <select
                  value={startYear}
                  onChange={(e) => setStartYear(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white text-gray-500"
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={() => setShowWorkPopup(false)}
            className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveExperience}
            className="bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            {isEditExperience ? 'Update' : 'Save'}
          </button>
        </div>
      </ProfileModal>
    </>
  );
}
