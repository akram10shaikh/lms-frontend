import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Certificate from './Certificate';

const renderCertificate = () =>
  render(
    <MemoryRouter initialEntries={['/certificate/1']}>
      <Routes>
        <Route path="/certificate/:id" element={<Certificate />} />
        <Route path="/my-accomplishments" element={<div>My Accomplishments Page</div>} />
      </Routes>
    </MemoryRouter>
  );

describe('Certificate behavior', () => {
  test('renders breadcrumb, learner completion details, and course stats', () => {
    renderCertificate();

    expect(screen.getByRole('link', { name: /^accomplishments$/i })).toHaveAttribute(
      'href',
      '/my-accomplishments'
    );
    expect(screen.getByText(/^course certificate$/i)).toBeInTheDocument();
    expect(screen.getByText(/completed by john adam/i)).toBeInTheDocument();
    expect(screen.getByText(/april 21, 2025/i)).toBeInTheDocument();
    expect(screen.getByText(/100%/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /web development - the ultimate bootcamp for beginners/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/4\.7 \( 395 ratings\) \| 1500 students enrolled/i)).toBeInTheDocument();
  });

  test('renders accomplishments, acquired skills, and additional skills', () => {
    renderCertificate();

    expect(screen.getByText(/coding exercises & quizzes/i)).toBeInTheDocument();
    expect(screen.getByText(/course certificate of proficiency/i)).toBeInTheDocument();
    expect(screen.getAllByText(/^html$/i)).toHaveLength(2);
    expect(screen.getAllByText(/^css$/i)).toHaveLength(2);
    expect(screen.getByText(/^java script$/i)).toBeInTheDocument();
    expect(screen.getByText(/responsive web design/i)).toBeInTheDocument();
    expect(screen.getByText(/front-end tooling/i)).toBeInTheDocument();
  });

  test('renders certificate preview card with support info and action buttons', () => {
    renderCertificate();

    expect(screen.getByText(/certificate of course completion/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^john adam$/i })).toBeInTheDocument();
    expect(screen.getByText(/15-01-2025 to 15-04-2025/i)).toBeInTheDocument();
    expect(screen.getByText(/support@learnpro\.in/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /share certificate/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /download certificate/i })).toBeInTheDocument();
  });

  test('navigates back to /my-accomplishments from breadcrumb link', () => {
    renderCertificate();

    fireEvent.click(screen.getByRole('link', { name: /^accomplishments$/i }));
    expect(screen.getByText('My Accomplishments Page')).toBeInTheDocument();
  });
});
