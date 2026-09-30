// tests/test_queries.js
'use strict';

const http = require('http');

const queries = [
  'Show all projects',
  'Explain AgentFlow AI',
  'Give me the GitHub link for SlotSync',
  'Which projects use Python?',
  'What technologies does Amruth know?',
  'What is Amruth currently learning?',
  'What certifications does Amruth have?',
  'Where does Amruth study?',
  'Show me his resume',
  'Is PulseForge completed?'
];

function testQuery(message, asSse = false) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ message });
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/chat',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
        'Accept': asSse ? 'text/event-stream' : 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body
        });
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function run() {
  console.log('Testing 10 queries against POST /api/chat...\n');
  let passed = 0;

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    try {
      // Test JSON
      const jsonRes = await testQuery(q, false);
      if (jsonRes.statusCode !== 200) {
        console.error(`[FAIL] Query ${i + 1}: "${q}" HTTP ${jsonRes.statusCode}:`, jsonRes.body);
        continue;
      }
      const parsed = JSON.parse(jsonRes.body);
      if (!parsed.structured || !parsed.structured.type) {
        console.error(`[FAIL] Query ${i + 1}: "${q}" missing structured response:`, parsed);
        continue;
      }

      // Check specific guardrails
      if (q.includes('PulseForge') && parsed.structured.text) {
        const textLower = parsed.structured.text.toLowerCase();
        if (textLower.includes('completed') && !textLower.includes('not completed') && !textLower.includes('planned')) {
          console.error(`[FAIL] Guardrail violation for PulseForge:`, parsed.structured.text);
          continue;
        }
      }

      console.log(`[PASS] Q${i + 1}: "${q}" -> type: ${parsed.structured.type}, provider: ${parsed.provider}`);
      console.log(`       Preview: ${parsed.structured.text.slice(0, 80).replace(/\n/g, ' ')}...`);
      passed++;
    } catch (e) {
      console.error(`[ERROR] Query ${i + 1}: "${q}" exception:`, e.message);
    }
  }

  // Test SSE streaming once
  console.log('\nTesting SSE Streaming on POST /api/chat with "Explain AgentFlow AI"...');
  try {
    const sseRes = await testQuery('Explain AgentFlow AI', true);
    if (sseRes.statusCode === 200 && sseRes.body.includes('event: done')) {
      console.log('[PASS] SSE streaming returned valid event stream with event: done!');
      passed++;
    } else {
      console.error('[FAIL] SSE streaming failed. Status:', sseRes.statusCode, 'Body:', sseRes.body);
    }
  } catch (e) {
    console.error('[ERROR] SSE test exception:', e.message);
  }

  console.log(`\nResults: ${passed} / 11 tests passed.`);
}

run();
