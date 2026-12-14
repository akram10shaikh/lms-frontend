import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import AssignmentPage from './AssignmentPage';
import { AuthProvider } from '../context/AuthContext';

const renderAssignmentPage = (initialEntries = ['/courses', '/assignment']) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={initialEntries} initialIndex={initialEntries.length - 1}>
        <Routes>
          <Route path="/courses" element={<div>Previous Courses Page</div>} />
          <Route path="/assignment" element={<AssignmentPage />} />
          <Route path="/notifications" element={<div>Notifications Destination</div>} />
          <Route path="/chatwindow" element={<div>Chat Window Destination</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

describe('AssignmentPage behavior', () => {
  beforeEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1280,
    });
    window.dispatchEvent(new Event('resize'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('renders course sidebar, task card, and submission editor', () => {
    renderAssignmentPage();

    expect(screen.getByRole('heading', { name: /mid term: task 1/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^web development$/i })).toBeInTheDocument();
    expect(screen.getByText(/exploring html algorithms/i)).toBeInTheDocument();
    expect(screen.getByText(/frame works and algorithms\.pdf/i)).toBeInTheDocument();
    expect(screen.getByText(/due date 22\/09\/2024/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/add description here/i)).toBeInTheDocument();
  });

  test('opens MissingDetails popup when submitting with empty description and no attachments', () => {
    renderAssignmentPage();

    fireEvent.click(screen.getByRole('button', { name: /^submit$/i }));
    expect(screen.getByText(/missing or invalid answers/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^cancel$/i }));
    expect(screen.queryByText(/missing or invalid answers/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^submit$/i }));
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
    expect(screen.getByText(/ready to submit\?/i)).toBeInTheDocument();
  });

  test('submits assignment with description, shows loader, and displays success status', () => {
    vi.useFakeTimers();
    renderAssignmentPage();

    fireEvent.change(screen.getByPlaceholderText(/add description here/i), {
      target: { value: 'Completed HTML rendering algorithms write-up.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^submit$/i }));

    expect(screen.getByText(/ready to submit\?/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));

    expect(screen.getByText(/evaluating your submission/i)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.queryByText(/evaluating your submission/i)).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/assignment submitted successfully!/i);
  });

  test('allows direct submission when a file attachment is uploaded without description', () => {
    const { container } = renderAssignmentPage();
    const fileInput = container.querySelector('input[type="file"]');
    const file = new File(['<html></html>'], 'demo.html', { type: 'text/html' });

    fireEvent.change(fileInput, { target: { files: [file] } });
    expect(screen.getByText('demo.html')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^submit$/i }));

    expect(screen.queryByText(/missing or invalid answers/i)).not.toBeInTheDocument();
    expect(screen.getByText(/ready to submit\?/i)).toBeInTheDocument();
  });

  test('switches active module when clicking a module in the sidebar', () => {
    renderAssignmentPage();

    const module1 = screen.getByText(/^module 1$/i);
    const module3 = screen.getByText(/^module 3$/i);
    expect(module1).toHaveClass('assignment-module-item--active');
    expect(module3).not.toHaveClass('assignment-module-item--active');

    fireEvent.click(module3);
    expect(module3).toHaveClass('assignment-module-item--active');
    expect(module1).not.toHaveClass('assignment-module-item--active');
  });

  test('navigates directly to Notifications and Chat with Trainer when form is clean', () => {
    const { unmount } = renderAssignmentPage();

    fireEvent.click(screen.getByText(/^notifications$/i));
    expect(screen.getByText('Notifications Destination')).toBeInTheDocument();

    unmount();
    renderAssignmentPage();

    fireEvent.click(screen.getByText(/^chat with trainer$/i));
    expect(screen.getByText('Chat Window Destination')).toBeInTheDocument();
  });

  test('prompts LeaveContinue popup when navigating away with unsaved description', () => {
    renderAssignmentPage();

    fireEvent.change(screen.getByPlaceholderText(/add description here/i), {
      target: { value: 'Draft answer in progress' },
    });
    fireEvent.click(screen.getByText(/^notifications$/i));

    expect(screen.getByText(/are you sure want to leave\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^cancel$/i }));
    expect(screen.queryByText(/are you sure want to leave\?/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByText(/^chat with trainer$/i));
    expect(screen.getByText(/are you sure want to leave\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
    expect(screen.getByText('Previous Courses Page')).toBeInTheDocument();
  });

  test('toggles mobile sidebar menu at mobile viewport width', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });

    renderAssignmentPage();

    const toggleBtn = screen.getByRole('button', { name: /show menu/i });
    expect(toggleBtn).toBeInTheDocument();

    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /hide menu/i })).toBeInTheDocument();
  });
});
