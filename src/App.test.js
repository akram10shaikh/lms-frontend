import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import axios from 'axios';
import App from './App';
import { getSafeRedirectPath } from './api/authClient';

jest.mock('axios', () => {
  const mockAxios = {
    get: jest.fn(),
    post: jest.fn(),
    create: jest.fn(),
  };
  mockAxios.create.mockReturnValue(mockAxios);
  return mockAxios;
});

const originalApiUrl = process.env.REACT_APP_API_URL;

beforeEach(() => {
  jest.clearAllMocks();
  axios.create.mockReturnValue(axios);
  delete process.env.REACT_APP_API_URL;
  axios.get.mockRejectedValue({ response: { status: 401 } });
  axios.post.mockRejectedValue({ response: { status: 401 } });
});

afterAll(() => {
  if (originalApiUrl !== undefined) {
    process.env.REACT_APP_API_URL = originalApiUrl;
  } else {
    delete process.env.REACT_APP_API_URL;
  }
});

const renderAppAt = (path = '/') => {
  window.history.pushState({}, 'Test page', path);
  return render(
    <GoogleOAuthProvider clientId="test-client-id">
      <App />
    </GoogleOAuthProvider>
  );
};

test('renders landing page hero heading', () => {
  renderAppAt('/');
  expect(screen.getByRole('heading', { level: 1, name: /Get Lifetime Deal/i })).toBeInTheDocument();
});

test('renders 404 page for unknown routes', () => {
  renderAppAt('/nonexistent-qa-route');
  expect(screen.getByText(/Page not found/i)).toBeInTheDocument();
});

test('renders coupon enrollment page at /enroll', () => {
  renderAppAt('/enroll');
  expect(screen.getByPlaceholderText(/Enter coupon code/i)).toBeInTheDocument();
});

test('navbar Filters button navigates to /courses', () => {
  renderAppAt('/');
  fireEvent.click(screen.getByRole('button', { name: /Filters/i }));
  expect(window.location.pathname).toBe('/courses');
});

test('/login and /courses/advanced-frontend have no dead # links', () => {
  const { unmount } = renderAppAt('/login');
  const loginHashLinks = screen.queryAllByRole('link').filter((a) => a.getAttribute('href') === '#');
  expect(loginHashLinks).toHaveLength(0);
  unmount();

  renderAppAt('/courses/advanced-frontend');
  const courseHashLinks = screen.queryAllByRole('link').filter((a) => a.getAttribute('href') === '#');
  expect(courseHashLinks).toHaveLength(0);
});

test('unauthenticated users are redirected to /login from private routes', async () => {
  for (const privatePath of ['/home', '/myProfile', '/payment', '/settings']) {
    const { unmount } = renderAppAt(privatePath);
    await waitFor(() => {
      expect(window.location.pathname).toBe('/login');
    });
    expect(screen.getByRole('button', { name: /Login to Learn/i })).toBeInTheDocument();
    unmount();
  }
});

test('login fails closed when REACT_APP_API_URL is not configured', async () => {
  renderAppAt('/login');
  const emailInput = await screen.findByPlaceholderText(/Enter Email/i);
  fireEvent.change(emailInput, {
    target: { value: 'student@example.com' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Enter Password/i), {
    target: { value: 'secret123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Login to Learn/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/not configured/i);
  expect(window.location.pathname).toBe('/login');
  expect(axios.post).not.toHaveBeenCalled();
});

test('login rejects invalid credentials returned by backend', async () => {
  process.env.REACT_APP_API_URL = 'https://api.example.com';
  axios.post.mockRejectedValueOnce({
    response: { status: 401, data: { detail: 'Invalid email or password' } },
  });

  renderAppAt('/login');
  const emailInput = await screen.findByPlaceholderText(/Enter Email/i);
  fireEvent.change(emailInput, {
    target: { value: 'student@example.com' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Enter Password/i), {
    target: { value: 'wrongpass' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Login to Learn/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/Invalid email or password/i);
  expect(window.location.pathname).toBe('/login');
});

test('authenticated login allows /home, /payment, and clears session on logout', async () => {
  process.env.REACT_APP_API_URL = 'https://api.example.com';
  axios.post.mockResolvedValueOnce({
    data: { user: { id: 1, email: 'student@example.com', name: 'Student' } },
  });

  renderAppAt('/home');
  await waitFor(() => {
    expect(window.location.pathname).toBe('/login');
  });

  const emailInput = await screen.findByPlaceholderText(/Enter Email/i);
  fireEvent.change(emailInput, {
    target: { value: 'student@example.com' },
  });
  fireEvent.change(screen.getByPlaceholderText(/Enter Password/i), {
    target: { value: 'ValidPass123!' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Login to Learn/i }));

  await waitFor(() => {
    expect(window.location.pathname).toBe('/home');
  });
  const redeemLink = await screen.findByRole('link', { name: /Redeem Now/i });
  expect(redeemLink).toHaveAttribute('href', '/enroll');
  const homeHashLinks = screen.queryAllByRole('link').filter((a) => a.getAttribute('href') === '#');
  expect(homeHashLinks).toHaveLength(0);

  // Logout clears session and returns to /login
  axios.post.mockResolvedValueOnce({ data: { detail: 'Logged out' } });
  fireEvent.click(screen.getByAltText(/Profile/i));
  fireEvent.click(await screen.findByRole('button', { name: /Logout/i }));

  await waitFor(() => {
    expect(window.location.pathname).toBe('/login');
  });
});

test('authenticated /payment Continue to Payment navigates to /my-purchases', async () => {
  process.env.REACT_APP_API_URL = 'https://api.example.com';
  axios.get.mockResolvedValueOnce({
    data: { user: { id: 1, email: 'student@example.com', name: 'Student' } },
  });

  renderAppAt('/payment');
  const continueBtn = await screen.findByRole('button', { name: /Continue to Payment/i });
  fireEvent.click(continueBtn);

  await waitFor(() => {
    expect(window.location.pathname).toBe('/my-purchases');
  });
});

test('getSafeRedirectPath blocks open redirects and auth loops', () => {
  expect(getSafeRedirectPath('//evil.com')).toBe('/home');
  expect(getSafeRedirectPath('https://evil.com/phish')).toBe('/home');
  expect(getSafeRedirectPath('/\\evil.com')).toBe('/home');
  expect(getSafeRedirectPath('/login')).toBe('/home');
  expect(getSafeRedirectPath('/signup')).toBe('/home');
  expect(getSafeRedirectPath('/myProfile')).toBe('/myProfile');
});
