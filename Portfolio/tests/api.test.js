const http = require('http');
const assert = require('assert');
const app = require('../src/app');

let server;
let baseUrl;

async function runTests() {
  console.log('--- Starting API Integration Tests ---');
  let passed = 0;
  let failed = 0;

  // Start test server on ephemeral port
  await new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://127.0.0.1:${port}`;
      console.log(`Test server running on ${baseUrl}`);
      resolve();
    });
  });

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}`);
      console.error('    Error:', err.message);
      failed++;
    }
  }

  try {
    // 1. Root & Discovery
    await test('GET /api - Returns API documentation and endpoint registry', async () => {
      const res = await fetch(`${baseUrl}/api`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.service, 'Amruth CK Engineering Portfolio API');
      assert.ok(json.endpoints);
    });

    // 2. Health check
    await test('GET /api/health - Returns healthy status & system metrics', async () => {
      const res = await fetch(`${baseUrl}/api/health`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.status, 'UP');
      assert.ok(json.uptime);
    });

    // 3. Profile endpoints
    await test('GET /api/profile - Returns Amruth CK profile details', async () => {
      const res = await fetch(`${baseUrl}/api/profile`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.data.name, 'Amruth CK');
      assert.strictEqual(json.data.stats.cgpa, 7.74);
    });

    await test('GET /api/profile/skills - Returns skill taxonomy', async () => {
      const res = await fetch(`${baseUrl}/api/profile/skills`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.ok(Array.isArray(json.data.programming));
      assert.ok(json.data.programming.includes('Python'));
    });

    await test('GET /api/profile/education - Returns academic credentials', async () => {
      const res = await fetch(`${baseUrl}/api/profile/education`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.ok(Array.isArray(json.data));
      assert.ok(json.data[0].institution.includes('Yenepoya'));
    });

    // 4. Projects endpoints
    await test('GET /api/projects - Returns all 5 featured repositories', async () => {
      const res = await fetch(`${baseUrl}/api/projects`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.count, 5);
      assert.strictEqual(json.data.length, 5);
    });

    await test('GET /api/projects?tech=react - Filters projects by technology', async () => {
      const res = await fetch(`${baseUrl}/api/projects?tech=react`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.ok(json.count > 0);
      json.data.forEach(p => {
        assert.ok(p.techStack.some(t => t.toLowerCase().includes('react')));
      });
    });

    await test('GET /api/projects/agentflow - Returns single project details', async () => {
      const res = await fetch(`${baseUrl}/api/projects/agentflow`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.data.title, 'AgentFlow AI');
      assert.ok(json.data.githubUrl);
    });

    await test('GET /api/projects/invalid-id - Returns 404 for unknown project', async () => {
      const res = await fetch(`${baseUrl}/api/projects/nonexistent`);
      assert.strictEqual(res.status, 404);
      const json = await res.json();
      assert.strictEqual(json.success, false);
    });

    await test('GET /api/projects/stats - Returns aggregated system statistics', async () => {
      const res = await fetch(`${baseUrl}/api/projects/stats`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.data.projectsCount, 5);
    });

    // 5. Contact endpoint
    await test('POST /api/contact - Validates and saves contact inquiry', async () => {
      const res = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Recruiter Jane',
          email: 'jane@enterprise.tech',
          subject: 'Engineering Opportunity',
          message: 'Hello Amruth, we love your AgentFlow AI project and want to connect.'
        })
      });
      assert.strictEqual(res.status, 201);
      const json = await res.json();
      assert.strictEqual(json.success, true);
      assert.ok(json.details.messageId);
    });

    await test('POST /api/contact - Rejects invalid email', async () => {
      const res = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Tester',
          email: 'not-an-email',
          message: 'Testing validation error'
        })
      });
      assert.strictEqual(res.status, 400);
      const json = await res.json();
      assert.strictEqual(json.success, false);
    });

    // 6. Amruth AI Chat endpoint
    await test('POST /api/ai/chat - Answers questions about AgentFlow AI with rich HTML', async () => {
      const res = await fetch(`${baseUrl}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Explain AgentFlow AI'
        })
      });
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.intent, 'agentflow');
      assert.ok(json.html.includes('AgentFlow AI'));
    });

    await test('POST /api/ai/chat - Handles project listing prompt', async () => {
      const res = await fetch(`${baseUrl}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Show my projects'
        })
      });
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.intent, 'projects_overview');
      assert.ok(json.suggestions.length > 0);
    });

    await test('GET /api/ai/suggestions - Returns starter query chips', async () => {
      const res = await fetch(`${baseUrl}/api/ai/suggestions`);
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.ok(json.suggestions.length >= 4);
    });

    // 7. 404 handler
    await test('GET /api/unknown-route - Returns structured 404 JSON', async () => {
      const res = await fetch(`${baseUrl}/api/unknown-route`);
      assert.strictEqual(res.status, 404);
      const json = await res.json();
      assert.strictEqual(json.success, false);
    });

  } finally {
    await new Promise((resolve) => server.close(resolve));
    console.log('---------------------------------------');
    console.log(`Results: ${passed} passed, ${failed} failed`);
    if (failed > 0) {
      process.exit(1);
    }
  }
}

runTests();
