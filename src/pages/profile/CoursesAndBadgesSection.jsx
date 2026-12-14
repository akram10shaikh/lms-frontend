import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProfileModal from './ProfileModal';

const SAMPLE_COURSES = [1, 2, 3];
const SAMPLE_BADGES = [1, 2, 3, 4, 5, 6];

export default function CoursesAndBadgesSection() {
  const [showCoursesPopup, setShowCoursesPopup] = useState(false);

  return (
    <>
      <div className="h-auto lg:w-[800px] rounded-xl p-6 border border-gray-200 shadow-sm bg-white">
        <h1 className="text-xl font-bold text-gray-900">Courses</h1>
        <p className="font-medium text-gray-800 mt-3">My courses</p>
        <p className="text-sm text-gray-500 mt-1">
          List any courses you&apos;ve completed or are currently enrolled in. Adding relevant courses
          can help highlight your skills and learning journey.
        </p>
        <button
          type="button"
          className="text-blue-600 cursor-pointer pt-3 text-sm font-medium hover:text-blue-700"
          onClick={() => setShowCoursesPopup(true)}
        >
          + Add course
        </button>
      </div>

      <ProfileModal
        isOpen={showCoursesPopup}
        onClose={() => setShowCoursesPopup(false)}
        title="My courses"
        hideCloseButton
        overlayClassName="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-start justify-center pt-24 overflow-y-auto"
        panelClassName="bg-gray-50 shadow-lg rounded-2xl p-6 w-full max-w-[750px] mx-auto relative my-8"
      >
        <button
          type="button"
          onClick={() => setShowCoursesPopup(false)}
          className="flex items-center text-gray-700 hover:text-gray-900 mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span className="font-medium">Back</span>
        </button>

        <div className="space-y-4">
          {SAMPLE_COURSES.map((course) => (
            <div key={course} className="border border-gray-200 rounded-xl p-5 bg-white">
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-orange-500 rounded-sm mx-auto mb-1" />
                    <p className="text-[6px] text-gray-600 font-semibold">
                      UNIVERSITY
                      <br />
                      OF VIRGINIA
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-xs text-gray-500">University of virginia course</p>
                  <h3 className="font-bold text-gray-900 mt-1">Advanced Business Strategy</h3>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      Strategy and operations
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Finance
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Entrepreneurship
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Strategy
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Sales
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Operations Management
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Business Development
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Strategy and Operations
                    </span>
                    <span className="px-3 py-1 border border-gray-300 text-gray-600 text-xs rounded-full">
                      Strategy and Operations
                    </span>
                    <span className="text-blue-600 text-xs cursor-pointer hover:underline ml-2">
                      Show less
                    </span>
                  </div>

                  <div className="mt-3">
                    <Link
                      to="/certificate/1"
                      className="text-blue-600 text-sm font-medium hover:underline"
                    >
                      View Certificate
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">Completed August 2024</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ProfileModal>

      <div className="h-auto lg:w-[800px] rounded-xl p-6 border border-gray-200 shadow-sm bg-white">
        <h1 className="text-xl font-bold text-gray-900">Badges & Achievements</h1>

        <div className="flex flex-wrap gap-8 mt-6">
          {SAMPLE_BADGES.map((badge) => (
            <div key={badge} className="flex flex-col items-center">
              <div className="w-24 h-20 relative">
                <svg viewBox="0 0 80 60" className="w-full h-full" aria-hidden="true">
                  <rect
                    x="5"
                    y="5"
                    width="70"
                    height="45"
                    rx="4"
                    fill="#E8F4FD"
                    stroke="#60A5FA"
                    strokeWidth="2"
                  />
                  <line x1="15" y1="15" x2="50" y2="15" stroke="#93C5FD" strokeWidth="2" />
                  <line x1="15" y1="22" x2="55" y2="22" stroke="#93C5FD" strokeWidth="2" />
                  <line x1="15" y1="29" x2="45" y2="29" stroke="#93C5FD" strokeWidth="2" />
                  <line x1="15" y1="36" x2="40" y2="36" stroke="#93C5FD" strokeWidth="2" />
                  <circle cx="60" cy="35" r="12" fill="white" stroke="#60A5FA" strokeWidth="2" />
                  <circle cx="60" cy="35" r="6" fill="#60A5FA" />
                  <path
                    d="M54 45 L54 58 L57 54 L60 58 L60 45"
                    fill="#F87171"
                    stroke="#EF4444"
                    strokeWidth="1"
                  />
                  <path
                    d="M60 45 L60 58 L63 54 L66 58 L66 45"
                    fill="#F87171"
                    stroke="#EF4444"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-700 mt-2">Badge {badge}</p>
            </div>
          ))}
        </div>

        <p className="text-blue-600 cursor-pointer pt-6 text-sm font-medium hover:text-blue-700">
          + Add badges
        </p>
      </div>
    </>
  );
}
