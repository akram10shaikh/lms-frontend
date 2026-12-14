import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ChatWindowPage from './ChatWindowPage';
import { AuthProvider } from '../../context/AuthContext';

const renderChatWindowPage = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/chatwindow']}>
        <Routes>
          <Route path="/chatwindow" element={<ChatWindowPage />} />
          <Route path="/notifications" element={<div>Notifications Destination</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

describe('ChatWindowPage behavior', () => {
  test('renders course sidebar, recent conversations, and default Akash thread', () => {
    renderChatWindowPage();

    expect(screen.getByText(/recent conversations/i)).toBeInTheDocument();
    expect(screen.getByText(/morning, akash, i have question about my task/i)).toBeInTheDocument();
    expect(screen.getByText(/yes sure, any problem with your assignment\?/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/send your message/i)).toBeInTheDocument();
  });

  test('switches active conversation when clicking another trainer', () => {
    renderChatWindowPage();

    fireEvent.click(screen.getByText(/^nadia lauren$/i));
    expect(screen.getAllByText(/okay\. i know very well about it\.\./i)).toHaveLength(2);
    expect(screen.queryByText(/morning, akash, i have question about my task/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByText(/^jason statham$/i));
    expect(screen.getByText(/is there anything i can help\? just contact me\./i)).toBeInTheDocument();
  });

  test('sends a new message via button click and Enter key, ignoring blank messages', () => {
    renderChatWindowPage();

    const input = screen.getByPlaceholderText(/send your message/i);

    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getAllByText(/today/i).length).toBeGreaterThan(0);

    fireEvent.change(input, { target: { value: 'Can we review Module 2?' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Can we review Module 2?')).toBeInTheDocument();
    expect(input).toHaveValue('');

    fireEvent.change(input, { target: { value: 'Thanks for the help!' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText('Thanks for the help!')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  test('navigates to /notifications from the course sidebar', () => {
    renderChatWindowPage();

    fireEvent.click(screen.getByText(/^notifications$/i));
    expect(screen.getByText('Notifications Destination')).toBeInTheDocument();
  });
});
