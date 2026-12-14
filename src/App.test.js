import { fireEvent, render, screen } from '@testing-library/react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';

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

test('/home wires Redeem Now to /enroll and has no dead # links', () => {
  const { container } = renderAppAt('/home');
  const redeemLink = screen.getByRole('link', { name: /Redeem Now/i });
  expect(redeemLink).toHaveAttribute('href', '/enroll');
  expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);
});

test('/login and /courses/advanced-frontend have no dead # links', () => {
  const { container: loginContainer, unmount } = renderAppAt('/login');
  expect(loginContainer.querySelectorAll('a[href="#"]')).toHaveLength(0);
  unmount();

  const { container: courseContainer } = renderAppAt('/courses/advanced-frontend');
  expect(courseContainer.querySelectorAll('a[href="#"]')).toHaveLength(0);
});

test('/payment Continue to Payment navigates to /my-purchases', () => {
  renderAppAt('/payment');
  fireEvent.click(screen.getByRole('button', { name: /Continue to Payment/i }));
  expect(window.location.pathname).toBe('/my-purchases');
});
