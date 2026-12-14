import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Settings from './Settings';
import { AuthProvider } from '../context/AuthContext';

const renderSettings = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/settings']}>
        <Routes>
          <Route path="/settings" element={<Settings />} />
          <Route path="/communication-preferences" element={<div>Communication Preferences Page</div>} />
          <Route path="/calendar-sync" element={<div>Calendar Sync Page</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

describe('Settings behavior', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    window.dispatchEvent(new Event('resize'));
  });

  test('renders Settings sidebar navigation and all 8 collapsed accordion headers', () => {
    renderSettings();

    expect(screen.getByRole('heading', { name: /^settings$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /communication preferences/i })).toHaveAttribute(
      'href',
      '/communication-preferences'
    );
    expect(screen.getByRole('link', { name: /calendar sync/i })).toHaveAttribute('href', '/calendar-sync');
    expect(screen.getByRole('link', { name: /help center/i })).toHaveAttribute('href', '/help-center');

    expect(screen.getByText(/^name verification$/i)).toBeInTheDocument();
    expect(screen.getByText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByText(/^two factor authentication$/i)).toBeInTheDocument();
    expect(screen.getByText(/^connected devices$/i)).toBeInTheDocument();
    expect(screen.getByText(/^organization account$/i)).toBeInTheDocument();
    expect(screen.getByText(/^delete account$/i)).toBeInTheDocument();
    expect(screen.getByText(/^learner data report$/i)).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/enter your full name/i)).not.toBeInTheDocument();
  });

  test('expands and collapses the Account section with profile inputs', () => {
    renderSettings();

    const accountMatches = screen.getAllByText(/^account$/i);
    const accountHeader = accountMatches[accountMatches.length - 1];

    fireEvent.click(accountHeader);
    expect(screen.getByPlaceholderText(/enter your full name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your email address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save details/i })).toBeInTheDocument();

    fireEvent.click(accountHeader);
    expect(screen.queryByPlaceholderText(/enter your full name/i)).not.toBeInTheDocument();
  });

  test('switches between accordion sections one at a time', () => {
    renderSettings();

    fireEvent.click(screen.getByText(/^name verification$/i));
    expect(screen.getByText(/your name, adam r, is verified/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^password$/i));
    expect(screen.queryByText(/your name, adam r, is verified/i)).not.toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter current password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /update password/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^two factor authentication$/i));
    expect(screen.getByText(/enable two-factor authentication/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^connected devices$/i));
    expect(screen.getByText(/windows pc - chrome/i)).toBeInTheDocument();
    expect(screen.getByText(/iphone - safari/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^organization account$/i));
    expect(screen.getByRole('button', { name: /join organization/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^delete account$/i));
    expect(screen.getByRole('button', { name: /delete my account/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText(/^learner data report$/i));
    expect(screen.getByRole('button', { name: /download report/i })).toBeInTheDocument();
  });

  test('navigates when clicking a Settings sidebar link', () => {
    renderSettings();

    fireEvent.click(screen.getByRole('link', { name: /communication preferences/i }));
    expect(screen.getByText('Communication Preferences Page')).toBeInTheDocument();
  });

  test('toggles mobile menu button at mobile viewport width', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });

    renderSettings();

    const toggleBtn = screen.getByRole('button', { name: /show menu/i });
    expect(toggleBtn).toBeInTheDocument();

    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /hide menu/i })).toBeInTheDocument();
  });
});
