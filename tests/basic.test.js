const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('AeroPass package metadata and scripts are present', () => {
  const pkg = require('../package.json');
  assert.equal(pkg.name, 'aeropass');
  assert.ok(pkg.scripts.start);
  assert.ok(pkg.scripts.test);
});

test('database schema includes core relational entities', () => {
  const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8').toLowerCase();
  for (const table of ['users','movies','theatres','shows','bookings','reviews']) {
    assert.match(schema, new RegExp('create table if not exists ' + table));
  }
  assert.match(schema, /foreign key/);
  assert.match(schema, /engine=innodb/);
});

test('server includes customer authentication and transactional booking', () => {
  const server = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
  assert.match(server, /bcrypt\.hash/);
  assert.match(server, /beginTransaction/);
  assert.match(server, /requireAdmin|admin\s*=/);
  assert.match(server, /FOR UPDATE/);
});
