import React from 'react';

const TOOLBAR_CONTROLS = [
  { id: 'undo', label: 'Undo', content: '↩' },
  { id: 'redo', label: 'Redo', content: '↪' },
  { id: 'link', label: 'Insert link', content: '🔗' },
  { id: 'bold', label: 'Bold', content: <strong>B</strong> },
  { id: 'font', label: 'Text style', content: 'Aa' },
  { id: 'underline', label: 'Underline', content: <u>U</u> },
  { id: 'align-left', label: 'Align left', content: '≡' },
  { id: 'align-center', label: 'Align center', content: '≡' },
  { id: 'image', label: 'Insert image', content: '🖼' },
];

const AssignmentSubmissionForm = ({
  description,
  onDescriptionChange,
  attachments,
  onFileUpload,
  submitStatus,
  onSubmitClick,
}) => (
  <div className="assignment-attachments-section">
    <div className="assignment-attachments-header">
      <h3 className="assignment-attachments-title">Attachments (1)</h3>
      <span className="assignment-due-date">Due Date 22/09/2024</span>
    </div>

    <div className="assignment-text-editor">
      <textarea
        className="assignment-text-area"
        placeholder="Add Description Here"
        value={description}
        onChange={(e) => onDescriptionChange(e.target.value)}
      />
      <div className="assignment-editor-toolbar">
        <div className="assignment-toolbar-buttons">
          {TOOLBAR_CONTROLS.map((control) => (
            <button
              key={control.id}
              type="button"
              className="assignment-toolbar-btn"
              aria-label={control.label}
            >
              {control.content}
            </button>
          ))}
        </div>
        <label>
          <input
            type="file"
            className="assignment-file-input"
            onChange={onFileUpload}
            multiple
          />
          <span className="assignment-add-btn">Add</span>
        </label>
      </div>
    </div>

    {attachments.length > 0 && (
      <ul className="assignment-uploaded-list" aria-label="Uploaded files">
        {attachments.map((file, index) => (
          <li key={`${file.name}-${index}`} className="assignment-uploaded-item">
            {file.name}
          </li>
        ))}
      </ul>
    )}

    {submitStatus && (
      <div role="status" className="assignment-status-banner">
        {submitStatus}
      </div>
    )}

    <button
      type="button"
      className="assignment-submit-btn"
      onClick={onSubmitClick}
    >
      Submit
    </button>
  </div>
);

export default AssignmentSubmissionForm;
