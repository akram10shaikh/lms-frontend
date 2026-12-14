import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faCheck } from '@fortawesome/free-solid-svg-icons';

const RatingStars = ({ rating }) => {
  const fullStars = Math.floor(rating);
  return (
    <div className="certificate-stars">
      {Array.from({ length: 5 }, (_, index) => (
        <FontAwesomeIcon
          key={index}
          icon={faStar}
          className={index < fullStars ? 'certificate-star-icon' : 'certificate-star-empty'}
        />
      ))}
    </div>
  );
};

const CertificateDetails = ({ data }) => (
  <div className="certificate-left-column">
    <div className="certificate-completion-card">
      <div className="certificate-user-section">
        <div className="certificate-user-avatar">
          <img
            src="https://ui-avatars.com/api/?name=John+Adam&background=e5e7eb&color=374151&size=60"
            alt="User"
            className="certificate-avatar-image"
          />
        </div>
        <div className="certificate-user-info">
          <p className="certificate-completed-by">Completed by {data.userName}</p>
          <p className="certificate-completion-date">{data.completionDate}</p>
          <p className="certificate-grade-achieved">
            Grade Achieved: <span className="certificate-grade-value">{data.grade}</span>
          </p>
        </div>
      </div>
      <p className="certificate-verification-text">
        {data.userName} account is verified. LearnPro certifies their successful completion of{' '}
        {data.courseTitle.split(' - ')[0]} - bootcamp
      </p>
    </div>

    <div className="certificate-course-section">
      <h2 className="certificate-course-title">{data.courseTitle}</h2>
      <div className="certificate-course-stats">
        <RatingStars rating={data.ratings} />
        <span className="certificate-stats-text">
          {data.ratings} ( {data.reviewsCount} ratings) | {data.studentsEnrolled} Students Enrolled
        </span>
      </div>
    </div>

    <div className="certificate-skills-row">
      <div className="certificate-accomplishments-section">
        <h3 className="certificate-section-title">Accomplishments</h3>
        <div className="certificate-accomplishments-list">
          {data.accomplishments.map((item) => (
            <div key={item} className="certificate-accomplishment-item">
              <FontAwesomeIcon icon={faCheck} className="certificate-check-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="certificate-skills-column">
        <h3 className="certificate-section-title">Skills You Acquired</h3>
        {data.skillsAcquired.map((skill) => (
          <div key={skill.name} className="certificate-skill-item">
            <div className={`certificate-skill-icon certificate-skill-icon--${skill.icon}`}>
              {skill.icon.toUpperCase()}
            </div>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>

      <div className="certificate-skills-column">
        <h3 className="certificate-section-title certificate-section-title--hidden">Skills</h3>
        {data.additionalSkills.map((skill) => (
          <div key={skill} className="certificate-skill-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default CertificateDetails;
