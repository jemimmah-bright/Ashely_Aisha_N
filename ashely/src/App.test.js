import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import Contact from './components/Contact';

beforeEach(() => {
  window.scrollTo = jest.fn();
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

test('renders Ashley Aisha Nalukwago portfolio and WhatsApp link', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Ashley Aisha/i);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Nalukwago/i);

  const waLink = screen.getByRole('link', { name: /Chat with Ashley Aisha Nalukwago on WhatsApp/i });
  expect(waLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/256774083948'));
});

test('contact form validates missing fields and alerts client message was NOT sent', () => {
  render(<Contact />);
  const submitBtn = screen.getByRole('button', { name: /Send Inquiry/i });
  fireEvent.click(submitBtn);

  expect(screen.getByRole('alert')).toHaveTextContent(/Your Message Was Not Sent/i);
  expect(global.fetch).not.toHaveBeenCalled();
});

test('contact form displays explicit error alert when email API fails', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: false,
    status: 500,
    text: async () => JSON.stringify({ message: 'SMTP gateway unavailable' }),
  });

  render(<Contact />);
  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Doe' } });
  fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'jane@example.com' } });
  fireEvent.change(screen.getByLabelText(/Subject/i), { target: { value: 'Sales Training Request' } });
  fireEvent.change(screen.getByLabelText(/^Message/i, { selector: 'textarea' }), {
    target: { value: 'We would love to schedule a sales team workshop next quarter.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

  await waitFor(() => {
    expect(screen.getByRole('alert')).toHaveTextContent(/Your Information Was NOT Sent/i);
  });
  expect(screen.getByRole('alert')).toHaveTextContent(/SMTP gateway unavailable/i);
});

test('contact form confirms delivery when email API returns success', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    status: 200,
    text: async () => JSON.stringify({ success: 'true', message: 'Email sent' }),
  });

  render(<Contact />);
  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Smith' } });
  fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'john@example.com' } });
  fireEvent.change(screen.getByLabelText(/Subject/i), { target: { value: 'Board Advisory' } });
  fireEvent.change(screen.getByLabelText(/^Message/i, { selector: 'textarea' }), {
    target: { value: 'Interested in engaging your advisory services for our board.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

  await waitFor(() => {
    expect(screen.getByRole('status')).toHaveTextContent(/Inquiry Sent Successfully/i);
  });
  expect(global.fetch).toHaveBeenCalledWith(
    'https://formsubmit.co/ajax/ashleyaisha3@gmail.com',
    expect.objectContaining({ method: 'POST' })
  );
});

test('contact form rejects spoofed 200 OK when API returns success false', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    status: 200,
    text: async () =>
      JSON.stringify({ success: 'false', message: 'This form needs Activation.' }),
  });

  render(<Contact />);
  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Grace A' } });
  fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'grace@example.com' } });
  fireEvent.change(screen.getByLabelText(/Subject/i), { target: { value: 'Consultation' } });
  fireEvent.change(screen.getByLabelText(/^Message/i, { selector: 'textarea' }), {
    target: { value: 'I would like to book an executive consultation next week.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

  await waitFor(() => {
    expect(screen.getByRole('alert')).toHaveTextContent(/Your Information Was NOT Sent/i);
  });
  expect(screen.getByRole('alert')).toHaveTextContent(/needs Activation/i);
});
