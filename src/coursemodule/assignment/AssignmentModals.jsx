import React from 'react';
import SubmitPopup from '../../popup/SubmitPopup';
import Loaderpopup from '../../popup/Loaderpopup';
import MissingDetails from '../../popup/MissingDetails';
import LeaveContinue from '../../popup/LeaveContinue';

const ModalOverlay = ({ children }) => (
  <div className="assignment-modal-overlay">{children}</div>
);

const AssignmentModals = ({
  showSubmitPopup,
  showMissingPopup,
  showLoader,
  showLeavePopup,
  onConfirmSubmit,
  onCancelSubmit,
  onContinueMissing,
  onCancelMissing,
  onConfirmLeave,
  onCancelLeave,
}) => (
  <>
    {showSubmitPopup && (
      <ModalOverlay>
        <SubmitPopup onContinue={onConfirmSubmit} onCancel={onCancelSubmit} />
      </ModalOverlay>
    )}

    {showMissingPopup && (
      <ModalOverlay>
        <MissingDetails onContinue={onContinueMissing} onCancel={onCancelMissing} />
      </ModalOverlay>
    )}

    {showLoader && (
      <ModalOverlay>
        <Loaderpopup />
      </ModalOverlay>
    )}

    {showLeavePopup && (
      <ModalOverlay>
        <LeaveContinue onContinue={onConfirmLeave} onCancel={onCancelLeave} />
      </ModalOverlay>
    )}
  </>
);

export default AssignmentModals;
