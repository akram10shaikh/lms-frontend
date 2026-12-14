import React from 'react';

const TASK_INSTRUCTIONS = [
  '1. Research And Identify Three Key Algorithms Used In HTML Rendering.',
  '2. Explain How These Algorithms Improve The Efficiency Of Web Page Loading.',
  '3. Create A Simple HTML Page That Demonstrates The Impact Of One Of These Algorithms In Action.',
  '4. Discuss How Understanding These Algorithms Can Enhance Your Problem-Solving Skills In Web Development.',
];

const AssignmentTaskCard = () => (
  <div className="assignment-task-card">
    <div className="assignment-task-header">
      <div className="assignment-task-info">
        <div className="assignment-task-icon" aria-hidden="true">📄</div>
        <div>
          <h3 className="assignment-task-title">Task 1</h3>
          <p className="assignment-task-meta">Fadil | Sep 18, 2024</p>
        </div>
      </div>
      <div className="assignment-task-status">
        <span className="assignment-submitted-badge">Submitted</span>
        <span className="assignment-more-icon" aria-hidden="true">⋮</span>
      </div>
    </div>

    <div className="assignment-task-description">
      <p className="assignment-task-lead">**Task: Exploring HTML Algorithms**</p>
      {TASK_INSTRUCTIONS.map((item) => (
        <p key={item} className="assignment-task-item">
          {item}
        </p>
      ))}
    </div>

    <div className="assignment-pdf-attachment">
      <div className="assignment-pdf-icon">PDF</div>
      <span className="assignment-pdf-name">Frame Works and Algorithms.pdf</span>
    </div>
  </div>
);

export default AssignmentTaskCard;
