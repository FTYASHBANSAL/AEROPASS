const base = process.env.AEROPASS_URL || 'http://127.0.0.1:3000';
async function request(path, options = {}, cookie = '') {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(base + path, { ...options, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(path + ' returned ' + response.status + ': ' + (body.error || 'request failed'));
  return { response, body };
}
async function main() {
  const health = await request('/api/health');
  if (health.body.ok !== true || health.body.database !== 'connected') throw new Error('Health endpoint did not confirm a live database connection.');
  const email = 'ci-' + Date.now() + '@example.test';
  const registered = await request('/api/register', { method: 'POST', body: JSON.stringify({ name: 'CI Test User', email, password: 'test-password-123' }) });
  const cookie = (registered.response.headers.get('set-cookie') || '').split(';')[0];
  if (!cookie) throw new Error('Registration did not establish a session cookie.');
  const movies = await request('/api/movies', {}, cookie);
  if (!Array.isArray(movies.body) || movies.body.length === 0) throw new Error('Seed movies were not returned.');
  const shows = await request('/api/shows?movieId=' + encodeURIComponent(movies.body[0].id), {}, cookie);
  if (!Array.isArray(shows.body) || shows.body.length === 0) throw new Error('Seed showtimes were not returned.');
  const show = shows.body[0];
  const seatMap = await request('/api/shows/' + show.id + '/seats', {}, cookie);
  const availableSeat = seatMap.body.find(seat => !seat.booked);
  if (!availableSeat) throw new Error('No available seat exists in the seeded show.');
  const created = await request('/api/bookings', { method: 'POST', body: JSON.stringify({ showId: show.id, seats: [availableSeat.seat] }) }, cookie);
  if (!created.body.bookingCode || created.body.total <= 0) throw new Error('Booking response is incomplete.');
  const bookings = await request('/api/bookings', {}, cookie);
  const booking = bookings.body.find(item => item.booking_code === created.body.bookingCode);
  if (!booking) throw new Error('New booking was not found in booking history.');
  await request('/api/bookings/' + booking.id + '/cancel', { method: 'POST' }, cookie);
  const refreshedSeats = await request('/api/shows/' + show.id + '/seats', {}, cookie);
  const restoredSeat = refreshedSeats.body.find(seat => seat.seat === availableSeat.seat);
  if (!restoredSeat || restoredSeat.booked) throw new Error('Cancelled seat was not restored.');
  await request('/api/logout', { method: 'POST' }, cookie);
  process.stdout.write('PASS: health, registration, movie/show discovery, seat booking, history, cancellation and seat restoration.\n');
}
main().catch(error => { console.error('Smoke test failed:', error); process.exitCode = 1; });
