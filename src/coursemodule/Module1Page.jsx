import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Module1Page.css';
import CourseShell from './components/CourseShell';
import Footer from '../HomePage/footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faClock,
  faPlay,
  faChevronDown,
  faClipboard,
  faBookOpen,
  faFileAlt,
  faVideo,
  faBook,
  faCheck,
  faVideoCamera,
} from '@fortawesome/free-solid-svg-icons';

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCardId, setOpenCardId] = useState(null);

  const toggleCard = (cardId, e) => {
    e.stopPropagation();
    if (cardId === 'card1') {
      navigate('/live-class');
    } else {
      setOpenCardId(openCardId === cardId ? null : cardId);
    }
  };

  return (
    <CourseShell activeSidebarTab="course">
        {/* Main section */}
        <main className="course-main">
          <div className="card">
  <div className="card-header" onClick={(e) => toggleCard('card1', e)}>
    <div className="card-header-content">
      <div className="card-title-row">
        <FontAwesomeIcon icon={faClock} className="card-icon" />
        <h4 className="card-title">Introduction to Web development and Fundamentals</h4>
      </div>
      <p className="card-subtitle">Live Classes</p>
    </div>
    <FontAwesomeIcon icon={faChevronDown} className={`card-arrow ${openCardId === 'card1' ? 'rotated' : ''}`} />
  </div>

  {openCardId === 'card1' && (
    <div className="card-body">
      <p className="card-description">
        Build real-world projects from scratch as you master the fundamentals of HTML, CSS, JavaScript, and dive into modern frameworks — all through interactive, instructor-led sessions.
      </p>

      <div className="card-meta">
        <span>
          <FontAwesomeIcon icon={faClock} /> <strong className='time'>10+ hours</strong> - video content left
        </span>
        <span>
          <FontAwesomeIcon icon={faBookOpen} /> <strong className='time'>1.2 hours</strong> of Readings left
        </span>
      </div>

      <div className="card-section">
        <h5>Video Content</h5>
        <p>
          All at your own pace with easy-to-follow video content, designed to ensure you understand each step clearly, while helping you master the material effectively.
        </p>
        <ul>
          <li>
  <FontAwesomeIcon icon={faVideo} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web development</Link>
    <span>Video - 2 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faBookOpen} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web development fundamentals</Link>
    <span>Reading - 10 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faVideo} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web Development</Link>
    <span>Video - 2 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faBookOpen} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web Development fundamentals</Link>
    <span>Reading - 10 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faVideo} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web Development</Link>
    <span>Video - 2 mins <em>(Approximately)</em></span>
  </div>
</li>

        </ul>
      </div>

      <div className="card-section">
        <h5>Additional Information</h5>
        <p>
          All at your own pace with easy-to-follow reading material, providing clear explanations, examples, and key insights to help you grasp the concepts and apply them confidently.
        </p>
        <ul>
          <li>
            <FontAwesomeIcon icon={faFileAlt} className="li-icon"/> 
            <div className="li-text">
            <Link to="/next-video-screen">Introduction to Web Development</Link>
            <span>
              Video - 2 mins <em>(Approximately)</em>
            </span>
            </div>
          </li>
          <li>
            <FontAwesomeIcon icon={faBookOpen} className="li-icon" /> 
            <div className="li-text">
            <Link to="/next-video-screen">Introduction to Web development fundamentals</Link>{' '}
            <span>
              Reading - 10 mins <em>(Approximately)</em>
            </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )}
</div>

          

{/* section 2 */}

          <div className="card">
  <div className="card-header" onClick={(e) => toggleCard('card2', e)}>
    <div className="card-header-content">
      <div className="card-title-row">
        <FontAwesomeIcon icon={faPlay} className="card-icon" />
        <h4 className="card-title">Introduction to Web development and Fundamentals</h4>
      </div>
      <p className="card-subtitle">Recorded Classes</p>
    </div>
    <FontAwesomeIcon icon={faChevronDown} className={`card-arrow ${openCardId === 'card1' ? 'rotated' : ''}`} />
  </div>

  {openCardId === 'card2' && (
    <div className="card-body">
      <p className="card-description">
        Master HTML, CSS, Javascript, and modern frameworks by building real-world projects from scratch - with on - demand, step - by - step recorded lessons you can access anytime.
      </p>

      <div className="card-meta">
        <span>
          <FontAwesomeIcon icon={faClock} /> <strong className='time'>10+ hours</strong> - video content left
        </span>
        <span>
          <FontAwesomeIcon icon={faBookOpen} /> <strong className='time'>1.2 hours</strong> of Readings left
        </span>
        <span>
          <FontAwesomeIcon icon={faBook}/><strong className='time'>3 assessment</strong> left with graded feature
        </span>
      </div>

      <div className="card-section">
        <h5>Video Content</h5>
        <p>
          All at your own pace with easy-to-follow video content, designed to ensure you understand each step clearly, while helping you master the material effectively.
        </p>
        <ul>
          <li>
  <FontAwesomeIcon icon={faCheck} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web development</Link>
    <span>Video - 2 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faCheck} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web development fundamentals</Link>
    <span>Reading - 10 mins <em>(Approximately)</em></span>
  </div>
</li>
<li>
  <FontAwesomeIcon icon={faVideo} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web Development</Link>
    <span>Video - 2 mins <em>(Approximately)</em></span>
  </div>
  <button className='sec2'>Resume</button>
</li>
<li>
  <FontAwesomeIcon icon={faBookOpen} className="li-icon" />
  <div className="li-text">
    <Link to="/next-video-screen">Introduction to Web Development fundamentals</Link>
    <span>Reading - 10 mins <em>(Approximately)</em></span>
  </div>
</li>
   </ul>
      </div>

      <div className="card-section">
        <h5>Additional Information</h5>
        <p>
          All at your own pace with easy-to-follow reading material, providing clear explanations, examples, and key insights to help you grasp the concepts and apply them confidently.
        </p>
        <ul>
          <li>
            <FontAwesomeIcon icon={faVideoCamera} className="li-icon"/> 
            <div className="li-text">
            <Link to="/next-video-screen">Introduction to Web Development</Link>
            <span>
              Video - 2 mins <em>(Approximately)</em>
            </span>
            </div>
            <button className='sec2'>Resume</button>
          </li>
          <li>
            <FontAwesomeIcon icon={faBookOpen} className="li-icon" /> 
            <div className="li-text">
            <Link to="/next-video-screen">Introduction to Web development fundamentals</Link>{' '}
            <span>
              Reading - 10 mins <em>(Approximately)</em>
            </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )}
</div>
  
  {/* section 3 */}

    <div className="card">
  <div className="card-header" onClick={(e) => toggleCard('card3', e)}>
    <div className="card-header-content">
      <div className="card-title-row">
        <FontAwesomeIcon icon={faClipboard} className="card-icon" />
        <h4 className="card-title">Introduction to Web development and Fundamentals</h4>
      </div>
      <p className="card-subtitle">Assignments</p>
    </div>
    <FontAwesomeIcon icon={faChevronDown} className={`card-arrow ${openCardId === 'card1' ? 'rotated' : ''}`} />
  </div>

  {openCardId === 'card3' && (
    <div className="card-body">
      <p className="card-description">
        Apply what you've learned by working on real-world and projects designedd to strengthen your understanding of HTML, CSS, Javascript, and modern frameworks.
      </p>

      <div className="card-meta">
        <span>
          <FontAwesomeIcon icon={faBook}/><strong className='time'>5+ assessment</strong> with on spot grades and Feedbacks
        </span>
      </div>

      <table className="assignment-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Due Date</th>
            <th>Weight</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {[...Array(5)].map((_, i) => (
            <tr key={i}>
              <td className='table' style={{marginTop:'25px'}}>
                <FontAwesomeIcon icon={faFileAlt} className="li-icon" />
                Module Quiz: Introduction to Python Development<br/> <span>Graded Quiz</span>
              </td>
              <td>April 25</td>
              <td>15%</td>
              <td>--</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>

          {/* Footer */}
          <Footer />
        </main>
    </CourseShell>
  );
};

export default Dashboard;
