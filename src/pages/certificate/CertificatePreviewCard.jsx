import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faDownload } from '@fortawesome/free-solid-svg-icons';

const CertificatePreviewCard = ({ data }) => (
  <div className="certificate-right-column">
    <div className="certificate-card">
      <div className="certificate-logo">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#3b82f6">
          <path
            d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
            stroke="#3b82f6"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <span className="certificate-logo-text">LearnPro</span>
      </div>

      <p className="certificate-card-title">Certificate of Course Completion</p>

      <h2 className="certificate-name">{data.userName}</h2>

      <p className="certificate-description">
        This certificate proudly recognizes for successfully completing the Web Development Course
        from {data.certificateDateRange}. Your efforts have left a lasting impact, and we commend
        your commitment to excellence and professional growth.
      </p>

      <div className="certificate-badges">
        <div className="certificate-badge certificate-badge--verified">
          <FontAwesomeIcon icon={faCheck} />
        </div>
        <div className="certificate-badge">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5">
            <path d="M3 17.5L9 11.5L13 15.5L21 7.5" />
            <path d="M14 7.5H21V14.5" />
          </svg>
        </div>
        <div className="certificate-badge">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5">
            <circle cx="12" cy="8" r="6" />
            <path d="M8.5 14L7 22L12 19L17 22L15.5 14" />
          </svg>
        </div>
      </div>

      <p className="certificate-support-email">
        For More Information Visit: {data.supportEmail}
      </p>

      <div className="certificate-buttons">
        <button type="button" className="certificate-share-btn">
          Share Certificate
        </button>
        <button type="button" className="certificate-download-btn">
          <FontAwesomeIcon icon={faDownload} />
          Download Certificate
        </button>
      </div>
    </div>
  </div>
);

export default CertificatePreviewCard;
