import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CourseOverview from './CourseOverview';
import Module1Page from './Module1Page';
import ModulePage from '../learnpage/ModulePage';
import NextVideoScreen from '../learnpage/NextVideoScreen';
import { AuthProvider } from '../context/AuthContext';

const renderWithRoutes = (initialEntry, element) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path={initialEntry} element={element} />
          <Route path="/module1" element={<div>Module 1 Destination</div>} />
          <Route path="/quiz" element={<div>Quiz Destination</div>} />
          <Route path="/assignment" element={<div>Assignment Destination</div>} />
          <Route path="/notifications" element={<div>Notifications Destination</div>} />
          <Route path="/chatwindow" element={<div>Chat Window Destination</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

describe('coursemodule and learnpage shared shells', () => {
  test('CourseOverview opens share popup and navigates to quiz and module1', () => {
    renderWithRoutes('/courses', <CourseOverview />);

    expect(screen.getByText(/^Web Development Bootcamp$/i)).toBeInTheDocument();

    fireEvent.click(screen.getByAltText('Profile'));
    fireEvent.click(screen.getByText(/^Share$/i));
    expect(screen.getByText(/Share this page/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Course Material/i));
    fireEvent.click(screen.getByText(/Module 1/i));
    expect(screen.getByText('Module 1 Destination')).toBeInTheDocument();
  });

  test('Module1Page renders shared shell and navigates to chatwindow', () => {
    renderWithRoutes('/module1-test', <Module1Page />);

    expect(screen.getByText(/^Web Development Bootcamp$/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Chat with Trainer/i));
    expect(screen.getByText('Chat Window Destination')).toBeInTheDocument();
  });

  test('learnpage ModulePage sidebar navigates to /chatwindow', () => {
    renderWithRoutes('/learnpage/modulepage', <ModulePage />);

    expect(screen.getByText(/^Web Development Bootcamp$/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Chat with Trainer/i));
    expect(screen.getByText('Chat Window Destination')).toBeInTheDocument();
  });

  test('learnpage NextVideoScreen sidebar navigates to /notifications', () => {
    renderWithRoutes('/next-video-screen', <NextVideoScreen />);

    expect(screen.getByText(/^Web Development Bootcamp$/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/^Notifications$/i));
    expect(screen.getByText('Notifications Destination')).toBeInTheDocument();
  });
});
