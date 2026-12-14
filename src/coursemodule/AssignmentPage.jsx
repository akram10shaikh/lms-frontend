import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AfterNavbar from '../components/AfterLoginNavbar';
import Footer from '../HomePage/footer';
import useIsMobile from '../hooks/useIsMobile';
import AssignmentSidebar from './assignment/AssignmentSidebar';
import AssignmentTaskCard from './assignment/AssignmentTaskCard';
import AssignmentSubmissionForm from './assignment/AssignmentSubmissionForm';
import AssignmentModals from './assignment/AssignmentModals';
import './assignment/AssignmentPage.css';

const AssignmentPage = () => {
  const navigate = useNavigate();
  const [expandedModule, setExpandedModule] = useState('Module 1');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [showMissingPopup, setShowMissingPopup] = useState(false);
  const [showLeavePopup, setShowLeavePopup] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile(769);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const hasUnsavedWork = Boolean(description.trim()) || attachments.length > 0;

  const handleFileUpload = (e) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setAttachments((prev) => [...prev, ...files]);
  };

  const handleNavigateGuarded = (path) => {
    if (!hasUnsavedWork) {
      navigate(path);
    } else {
      setShowLeavePopup(true);
    }
  };

  const handleSubmitClick = () => {
    if (!hasUnsavedWork) {
      setShowMissingPopup(true);
    } else {
      setShowSubmitPopup(true);
    }
  };

  const handleConfirmSubmit = () => {
    setShowSubmitPopup(false);
    setShowLoader(true);
    submitTimerRef.current = setTimeout(() => {
      setShowLoader(false);
      setSubmitStatus('Assignment submitted successfully!');
    }, 2000);
  };

  return (
    <div className="assignment-page-wrapper">
      <AfterNavbar />

      <div className="assignment-main-container">
        <AssignmentSidebar
          isMobile={isMobile}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          expandedModule={expandedModule}
          onSelectModule={setExpandedModule}
          onNavigateGuarded={handleNavigateGuarded}
        />

        <main className="assignment-content">
          <div className="assignment-breadcrumb">
            <span>Web Development bootcamp</span>
            <span>&gt;</span>
            <span>Task</span>
            <span>&gt;</span>
            <span className="assignment-breadcrumb-active">Task 1</span>
          </div>

          <h1 className="assignment-page-title">Mid Term: Task 1</h1>

          <AssignmentTaskCard />

          <AssignmentSubmissionForm
            description={description}
            onDescriptionChange={setDescription}
            attachments={attachments}
            onFileUpload={handleFileUpload}
            submitStatus={submitStatus}
            onSubmitClick={handleSubmitClick}
          />
        </main>
      </div>

      <AssignmentModals
        showSubmitPopup={showSubmitPopup}
        showMissingPopup={showMissingPopup}
        showLoader={showLoader}
        showLeavePopup={showLeavePopup}
        onConfirmSubmit={handleConfirmSubmit}
        onCancelSubmit={() => setShowSubmitPopup(false)}
        onContinueMissing={() => {
          setShowMissingPopup(false);
          setShowSubmitPopup(true);
        }}
        onCancelMissing={() => setShowMissingPopup(false)}
        onConfirmLeave={() => {
          setShowLeavePopup(false);
          navigate(-1);
        }}
        onCancelLeave={() => setShowLeavePopup(false)}
      />

      <Footer />
    </div>
  );
};

export default AssignmentPage;
