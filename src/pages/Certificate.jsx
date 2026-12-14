import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import Footer from '../HomePage/footer';
import CertificateDetails from './certificate/CertificateDetails';
import CertificatePreviewCard from './certificate/CertificatePreviewCard';
import { CERTIFICATE_DATA } from './certificate/certificateData';
import './certificate/Certificate.css';

const Certificate = () => (
  <div className="certificate-container">
    <main className="certificate-content">
      <nav className="certificate-breadcrumb">
        <Link to="/my-accomplishments" className="certificate-breadcrumb-link">
          Accomplishments
        </Link>
        <FontAwesomeIcon icon={faChevronRight} className="certificate-breadcrumb-icon" />
        <span className="certificate-breadcrumb-current">Course Certificate</span>
      </nav>

      <div className="certificate-main-section">
        <CertificateDetails data={CERTIFICATE_DATA} />
        <CertificatePreviewCard data={CERTIFICATE_DATA} />
      </div>
    </main>

    <Footer />
  </div>
);

export default Certificate;
