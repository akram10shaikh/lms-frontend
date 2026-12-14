import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import ProfileModal from './ProfileModal';
import { readStoredJson, writeStoredJson } from './profileStorage';

export default function ContactInfoSection({ onError }) {
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [savedContact, setSavedContact] = useState(null);

  useEffect(() => {
    const storedContact = readStoredJson('contactInfo');
    if (storedContact) {
      setSavedContact(storedContact);
      setEmail(storedContact.email || '');
      setPhone(storedContact.phone || '');
      setLinkedin(storedContact.linkedin || '');
      setGithub(storedContact.github || '');
    }
  }, []);

  const saveContactInfo = () => {
    if (!email || !phone || !linkedin || !github) {
      onError('Please fill all required fields.');
      return;
    }
    onError('');
    const contactData = { email, phone, linkedin, github };
    writeStoredJson('contactInfo', contactData);
    setSavedContact(contactData);
    setShowContactPopup(false);
  };

  return (
    <>
      <div className="pt-6">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-base">Contact Information</p>
          <button
            type="button"
            aria-label="Edit contact information"
            onClick={() => setShowContactPopup(true)}
            className="text-blue-600 cursor-pointer hover:text-blue-800"
          >
            <FontAwesomeIcon icon={faPen} />
          </button>
        </div>

        <div className="flex flex-col gap-y-2 pt-2 text-gray-600">
          <p>{savedContact?.email || 'Enter Email ID'}</p>
          <p>{savedContact?.phone || 'Enter Phone Number'}</p>
          <p>{savedContact?.linkedin || 'Enter LinkedIn ID'}</p>
          <p>{savedContact?.github || 'Enter GitHub ID'}</p>
        </div>
      </div>

      <ProfileModal
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
        title="Edit Contact Information"
      >
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-4">
          Edit Contact Information
        </h2>

        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full mb-3 px-3 py-2 border rounded text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          className="w-full mb-3 px-3 py-2 border rounded text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />

        <input
          type="text"
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          placeholder="LinkedIn"
          className="w-full mb-3 px-3 py-2 border rounded text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />

        <input
          type="text"
          value={github}
          onChange={(e) => setGithub(e.target.value)}
          placeholder="GitHub"
          className="w-full mb-3 px-3 py-2 border rounded text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={() => setShowContactPopup(false)}
            className="text-gray-600 text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveContactInfo}
            className="bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </ProfileModal>
    </>
  );
}
