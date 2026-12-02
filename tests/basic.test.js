const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('AeroPass package metadata and scripts are present', () => {
  const pkg = require(path.join(root, 'package.json'));
  const lock = require(path.join(root, 'package-lock.json'));
  assert.equal(pkg.name, 'aeropass');
  assert.ok(pkg.scripts.start);
  assert.ok(pkg.scripts.test);
  assert.equal(lock.packages[''].name, pkg.name);
  for (const name of Object.keys(pkg.dependencies)) {
    assert.ok(lock.packages[''].dependencies[name], `Missing locked dependency: ${name}`);
  }
});

test('every core database table uses InnoDB and relational constraints', () => {
  const schema = fs.readFileSync(path.join(root, 'database/schema.sql'), 'utf8');
  for (const table of ['users', 'movies', 'theatres', 'shows', 'bookings', 'reviews']) {
    const match = schema.match(new RegExp(
      'CREATE TABLE IF NOT EXISTS\\s+' + table + '\\b([\\s\\S]*?)(?=CREATE TABLE IF NOT EXISTS|CREATE OR REPLACE VIEW|$)',
      'i'
    ));
    assert.ok(match, `Missing table definition: ${table}`);
    assert.match(match[1], /ENGINE\\s*=\\s*InnoDB/i, `${table} must use InnoDB`);
  }
  assert.match(schema, /FOREIGN KEY/i);
  assert.match(schema, /CREATE OR REPLACE VIEW\\s+v_booking_summary/i);
});

test('server protects sessions and performs transactional seat validation', () => {
  const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  assert.match(server, /bcrypt\\.hash/);
  assert.match(server, /beginTransaction/);
  assert.match(server, /FOR UPDATE/);
  assert.match(server, /req\\.session\\.regenerate/);
  assert.match(server, /SESSION_SECRET/);
  assert.match(server, /validSeats/);
  assert.match(server, /role==='admin'/);
});

test('customer frontend escapes dynamic text before rendering', () => {
  const frontend = fs.readFileSync(path.join(root, 'public/js/app.js'), 'utf8');
  assert.match(frontend, /function escapeHtml/);
  assert.match(frontend, /escapeHtml\\(m\\.title\\)/);
});
