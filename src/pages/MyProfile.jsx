import { useState } from 'react';
import PersonalDetailsSection from './profile/PersonalDetailsSection';
import ContactInfoSection from './profile/ContactInfoSection';
import WorkPreferencesSection from './profile/WorkPreferencesSection';
import AdditionalInfoSection from './profile/AdditionalInfoSection';
import ExperienceSection from './profile/ExperienceSection';
import EducationSection from './profile/EducationSection';
import CoursesAndBadgesSection from './profile/CoursesAndBadgesSection';

function MyProfile() {
  const [profileError, setProfileError] = useState('');

  return (
    <section className="h-auto px-4 md:px-6 pt-32">
      <div className="mx-auto flex max-w-[1220px] flex-col gap-6">
        {profileError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-center justify-between"
          >
            <span>{profileError}</span>
            <button
              type="button"
              onClick={() => setProfileError('')}
              className="ml-4 font-semibold text-red-700"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="lg:flex">
          <div className="h-auto md:w-[200px] lg:w-[350px] bg-blue-50 p-6 text-sm border-r-2 border-gray">
            <PersonalDetailsSection onError={setProfileError} />
            <ContactInfoSection onError={setProfileError} />
            <WorkPreferencesSection />
            <AdditionalInfoSection onError={setProfileError} />
          </div>

          <div className="min-h-[900px] w-full lg:w-[900px] lg:pt-12 lg:px-16 gap-y-6 flex flex-col">
            <ExperienceSection onError={setProfileError} />
            <EducationSection onError={setProfileError} />
            <CoursesAndBadgesSection />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyProfile;
