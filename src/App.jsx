import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useState } from 'react';
import BeforeLoginNavbar from './components/BeforeLoginNavbar';
import AfterLoginNavbar from './components/AfterLoginNavbar';
import RequireAuth from './components/RequireAuth';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './HomePage/homepage';

const LearnPage = lazy(() => import('./learnpage/LearnPage'));
const LearnCourseOverview = lazy(() => import('./learnpage/CourseOverview'));
const NextVideoScreen = lazy(() => import('./learnpage/NextVideoScreen'));
const ModulePage = lazy(() => import('./learnpage/ModulePage'));
const ProfilePopup = lazy(() => import('./pages/ProfilePopup'));
const EnrollPage = lazy(() => import('./pages/EnrollPage'));
const MyProfile = lazy(() => import('./pages/MyProfile'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignUp = lazy(() => import('./pages/SignUp'));
const PhoneNumber = lazy(() => import('./pages/PhoneNumber'));
const Verification = lazy(() => import('./pages/Verification'));
const Enroll = lazy(() => import('./CourseEnrolled/Enroll'));
const Nocoupon = lazy(() => import('./pages/Nocoupon'));
const CourseOverview = lazy(() => import('./coursemodule/CourseOverview'));
const Module1Page = lazy(() => import('./coursemodule/Module1Page'));
const QuizPage = lazy(() => import('./coursemodule/QuizPages'));
const Quiz1Page = lazy(() => import('./coursemodule/Quiz1Page'));
const QuizAnswer = lazy(() => import('./coursemodule/QuizAnswer'));
const AssignmentPage = lazy(() => import('./coursemodule/AssignmentPage'));
const NotificationPage = lazy(() => import('./coursemodule/components/NotificationPage'));
const ChatWindowPage = lazy(() => import('./coursemodule/components/ChatWindowPage'));
const AnnouncementPage = lazy(() => import('./learnpage/Announcement'));
const CourseDetails = lazy(() => import('./CourseDetails/homepage'));
const Home = lazy(() => import('./AfterLogin/Home'));
const Settings = lazy(() => import('./pages/Settings'));
const CommunicationPreferences = lazy(() => import('./pages/CommunicationPreferences'));
const CalendarSync = lazy(() => import('./pages/CalendarSync'));
const MyAccomplishments = lazy(() => import('./pages/MyAccomplishments'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const MyPurchases = lazy(() => import('./pages/MyPurchases'));
const Payment = lazy(() => import('./pages/Payment'));
const Certificate = lazy(() => import('./pages/Certificate'));
const ThankInstructor = lazy(() => import('./pages/ThankInstructor'));
const AccountNotifications = lazy(() => import('./pages/AccountNotifications'));
const Refunds = lazy(() => import('./pages/Refunds'));
const TicketRequest = lazy(() => import('./pages/TicketRequest'));
const ChatBot = lazy(() => import('./components/ChatBot'));
const SetupAccount = lazy(() => import('./pages/SetupAccount'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteFallback = () => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-[40vh] items-center justify-center text-sm text-gray-500"
  >
    Loading...
  </div>
);

const AppRoutes = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [isProfileIncomplete, setIsProfileIncomplete] = useState(true);

  const handlePaySubmit = () => {
    setIsProfileIncomplete(false);
  };

  const excludedNavRoutes = [
    '/signup',
    '/login',
    '/phone',
    '/verification',
    '/enroll',
    '/nocoupon',
    '/ApplyCoupon',
    '/IncorrectCoupon',
    '/AllCoupons',
    '/CouponApplied',
    '/course-overview/python',
    '/course-overview/web',
    '/next-video-screen'
  ];

  const shouldShowNavBar = !excludedNavRoutes.includes(location.pathname);

  return (
    <>
      {shouldShowNavBar && (isAuthenticated ? <AfterLoginNavbar /> : <BeforeLoginNavbar />)}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/phone" element={<PhoneNumber />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/nocoupon" element={<Nocoupon />} />
        <Route path="/enroll" element={<EnrollPage />} />
        <Route path="/courses" element={<CourseOverview />} />
        <Route path="/courses/advanced-frontend" element={<CourseDetails />} />
        <Route path="/help-center" element={<HelpCenter />} />

        {/* Protected routes */}
        <Route element={<RequireAuth />}>
          <Route path="/home" element={<Home />} />
          <Route path="/course-enrolled" element={<Enroll />} />
          <Route path="/profile" element={<ProfilePopup isOpen={isProfileIncomplete} onClose={handlePaySubmit} />} />
          <Route path="/learnPage" element={<LearnPage />} />
          <Route path="/course-overview/python" element={<LearnCourseOverview />} />
          <Route path="/course-overview/web" element={<LearnCourseOverview />} />
          <Route path="/next-video-screen" element={<NextVideoScreen />} />
          <Route path="/learnpage/modulepage" element={<ModulePage />} />
          <Route path="/module-page" element={<ModulePage />} />
          <Route path="/myProfile" element={<MyProfile />} />
          <Route path="/module1" element={<Module1Page />} />
          <Route path="/assignment" element={<AssignmentPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/quiz1" element={<Quiz1Page />} />
          <Route path="/quiz-answer" element={<QuizAnswer />} />
          <Route path="/notifications" element={<NotificationPage />} />
          <Route path="/chatwindow" element={<ChatWindowPage />} />
          <Route path="/announcements" element={<AnnouncementPage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/communication-preferences" element={<CommunicationPreferences />} />
          <Route path="/calendar-sync" element={<CalendarSync />} />
          <Route path="/my-accomplishments" element={<MyAccomplishments />} />
          <Route path="/my-purchases" element={<MyPurchases />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/certificate/:id" element={<Certificate />} />
          <Route path="/thank-instructor/:id" element={<ThankInstructor />} />
          <Route path="/account-notifications" element={<AccountNotifications />} />
          <Route path="/refunds" element={<Refunds />} />
          <Route path="/ticket-request" element={<TicketRequest />} />
          <Route path="/setup-account" element={<SetupAccount />} />
        </Route>

        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Suspense fallback={null}>
        <ChatBot />
      </Suspense>
    </>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
