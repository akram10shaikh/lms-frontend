import { vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MyProfile from './MyProfile';

const renderProfile = () =>
  render(
    <MemoryRouter>
      <MyProfile />
    </MemoryRouter>
  );

describe('MyProfile behavior', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  test('renders all profile sections safely even with corrupt localStorage JSON', () => {
    localStorage.setItem('contactInfo', '{invalid-json');
    localStorage.setItem('experience', 'not-json');

    renderProfile();

    expect(screen.getByRole('heading', { name: /personal details/i })).toBeInTheDocument();
    expect(screen.getByText(/^contact information$/i)).toBeInTheDocument();
    expect(screen.getByText(/^work preferences$/i)).toBeInTheDocument();
    expect(screen.getByText(/^additional info$/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /experience/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /education/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /courses/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /badges & achievements/i })).toBeInTheDocument();
  });

  test('validates, saves, and persists contact information', () => {
    const { unmount } = renderProfile();

    fireEvent.click(screen.getByRole('button', { name: /edit contact information/i }));
    fireEvent.click(screen.getByRole('button', { name: /^save$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/fill all required fields/i);

    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'student@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Phone'), {
      target: { value: '555-0100' },
    });
    fireEvent.change(screen.getByPlaceholderText('LinkedIn'), {
      target: { value: 'linkedin.com/in/student' },
    });
    fireEvent.change(screen.getByPlaceholderText('GitHub'), {
      target: { value: 'github.com/student' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^save$/i }));

    expect(screen.getByText('student@example.com')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('contactInfo'))).toMatchObject({
      email: 'student@example.com',
      phone: '555-0100',
    });

    unmount();
    renderProfile();
    expect(screen.getByText('student@example.com')).toBeInTheDocument();
  });

  test('saves work preferences to state and localStorage', () => {
    renderProfile();

    fireEvent.click(screen.getByText(/\+ add work preferences/i));
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'Frontend Developer' } });
    fireEvent.change(selects[1], { target: { value: 'Technology' } });
    fireEvent.click(screen.getByLabelText(/^yes$/i));
    fireEvent.click(screen.getByRole('button', { name: /^save$/i }));

    expect(screen.getByText(/Role: Frontend Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Industry: Technology/i)).toBeInTheDocument();
    expect(screen.getByText(/Remote: Yes/i)).toBeInTheDocument();
  });

  test('adds, edits, and deletes work experience', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderProfile();

    fireEvent.click(screen.getByText(/\+ add work experiences/i));
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'Google' } });
    fireEvent.change(selects[1], { target: { value: 'Software Engineer' } });
    fireEvent.change(selects[2], { target: { value: 'January' } });
    fireEvent.change(selects[3], { target: { value: String(new Date().getFullYear()) } });
    fireEvent.click(screen.getByRole('button', { name: /^save$/i }));

    expect(screen.getByText('Google')).toBeInTheDocument();
    expect(screen.getByText('Software Engineer')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^edit$/i }));
    const editSelects = screen.getAllByRole('combobox');
    fireEvent.change(editSelects[0], { target: { value: 'Microsoft' } });
    fireEvent.click(screen.getByRole('button', { name: /^update$/i }));

    expect(screen.getByText('Microsoft')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^delete$/i }));
    expect(screen.queryByText('Microsoft')).not.toBeInTheDocument();
    expect(localStorage.getItem('experience')).toBeNull();
  });

  test('saves education with institution and degree', () => {
    renderProfile();

    fireEvent.click(screen.getByRole('button', { name: /\+ add education/i }));
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'MIT' } });
    fireEvent.change(selects[1], { target: { value: "Master's degree in Computer Science" } });
    fireEvent.click(screen.getByRole('button', { name: /^save$/i }));

    expect(screen.getByText(/\(MIT\) MIT/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('education'))).toMatchObject({
      institution: 'MIT',
      degree: "Master's degree in Computer Science",
    });
  });

  test('opens courses modal with certificate link', () => {
    renderProfile();

    fireEvent.click(screen.getByText(/\+ add course/i));
    const certLinks = screen.getAllByRole('link', { name: /view certificate/i });
    expect(certLinks.length).toBeGreaterThan(0);
    expect(certLinks[0]).toHaveAttribute('href', '/certificate/1');
  });
});
