import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faIdCard, faPen } from '@fortawesome/free-solid-svg-icons';
import avatar from '../../assets/avatar.png';
import ProfileModal from './ProfileModal';
import { readStoredString, removeStoredKey, writeStoredString } from './profileStorage';

export default function PersonalDetailsSection({ onError }) {
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [photoData, setPhotoData] = useState({ image: avatar });

  useEffect(() => {
    const savedImage = readStoredString('profileImage');
    if (savedImage) {
      setPhotoData({ image: savedImage });
    }
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/') && file.size <= 1024 * 1024) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        if (typeof imageData === 'string') {
          setPhotoData({ image: imageData });
          writeStoredString('profileImage', imageData);
        }
      };
      reader.readAsDataURL(file);
      onError('');
    } else {
      onError('Please upload an image under 1MB.');
    }
  };

  const handleRemovePhoto = () => {
    setPhotoData({ image: avatar });
    removeStoredKey('profileImage');
  };

  return (
    <>
      <div className="flex items-start justify-center pt-8 gap-2">
        <h2 className="font-bold text-xl">Personal Details</h2>
        <button
          type="button"
          aria-label="Edit personal details"
          onClick={() => setShowProfilePopup(true)}
          className="text-blue-600 hover:text-blue-800 cursor-pointer"
        >
          <FontAwesomeIcon icon={faPen} className="h-4 w-4" />
        </button>
      </div>

      <ProfileModal
        isOpen={showProfilePopup}
        onClose={() => setShowProfilePopup(false)}
        title="Personal details"
        panelClassName="bg-white rounded-2xl p-8 w-full max-w-[550px] mx-auto text-center relative shadow-lg"
      >
        <h2 className="text-2xl font-bold text-gray-900">Personal details</h2>
        <p className="text-gray-500 mt-1">
          Add your personal details as you would like it to appear on your profile.
        </p>

        <img
          src={photoData.image}
          alt="Profile preview"
          className="w-36 h-36 rounded-full border border-gray-600 mx-auto object-cover mt-4"
        />

        <div className="flex justify-center gap-3 mt-4">
          <label className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer text-sm hover:bg-blue-700">
            Change photo
            <input type="file" onChange={handlePhotoChange} className="hidden" />
          </label>

          <button
            type="button"
            onClick={handleRemovePhoto}
            className="border border-blue-600 text-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-50"
          >
            Remove
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-2">
          Maximum size: 1MB. Supported formats: JPG, GIF, or PNG.
        </p>

        <button
          type="button"
          onClick={() => setShowProfilePopup(false)}
          className="w-full bg-blue-600 text-white py-2 mt-6 rounded hover:bg-blue-700 text-sm font-semibold"
        >
          Save
        </button>
      </ProfileModal>

      <div className="flex flex-col items-center mt-5">
        <img src={photoData.image} alt="Profile" className="h-36 w-36 rounded-full object-cover" />
        <p className="mt-2 font-semibold">Vishal</p>
      </div>

      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={() => setShowProfilePopup(true)}
          className="border border-blue-500 text-blue-500 h-10 w-52 rounded-md text-sm hover:text-blue-700 hover:border-blue-700"
        >
          <FontAwesomeIcon icon={faIdCard} className="mr-2" />
          Personal Details
        </button>
      </div>

      <p className="font-semibold pt-4 text-base">
        Profile Completion <span className="text-blue-600">75%</span>
      </p>

      <div className="bg-gray-200 h-3 rounded-full mt-4">
        <div className="bg-blue-600 h-3 rounded-full" style={{ width: '75%' }} />
      </div>
    </>
  );
}
