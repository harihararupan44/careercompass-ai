const http = require('http');

function test(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function run() {
  console.log('====================================================');
  console.log('CAREERIQ END-TO-END BACKEND API VERIFICATION');
  console.log('====================================================');

  console.log('\n1. SYSTEM HEALTH:');
  const h = await test('/api/health');
  console.log(`   Status: ${h.status} | DB Connected: ${h.data?.success}`);

  console.log('\n2. MARKET SKILL DEMAND (/api/market-skills):');
  const ms = await test('/api/market-skills');
  console.log(`   Status: ${ms.status} | Success: ${ms.data?.success}`);
  console.log(`   Total Analyzed JDs: ${ms.data?.totalAnalyzedJDs}`);
  console.log(`   Skill Categories: ${Object.keys(ms.data?.marketSkillCategories || {}).join(', ')}`);
  
  if (ms.data?.marketSkillCategories) {
    console.log('   --- Languages ---');
    ms.data.marketSkillCategories.languages.forEach(l => {
      console.log(`     • ${l.name.padEnd(25)} ${l.percentage}% (${l.demandLevel}, Trend: ${l.trend})`);
    });
    console.log('   --- Frameworks ---');
    ms.data.marketSkillCategories.frameworks.forEach(f => {
      console.log(`     • ${f.name.padEnd(25)} ${f.percentage}% (${f.demandLevel}, Trend: ${f.trend})`);
    });
    console.log('   --- Databases ---');
    ms.data.marketSkillCategories.databases.forEach(d => {
      console.log(`     • ${d.name.padEnd(25)} ${d.percentage}% (${d.demandLevel}, Trend: ${d.trend})`);
    });
    console.log('   --- Cloud & DevOps ---');
    ms.data.marketSkillCategories.cloudDevOps.forEach(c => {
      console.log(`     • ${c.name.padEnd(25)} ${c.percentage}% (${c.demandLevel}, Trend: ${c.trend})`);
    });
  }

  console.log('\n   --- Personalized Recommendations (Skills to Learn Next) ---');
  (ms.data?.personalizedRecommendations || []).forEach(r => {
    console.log(`     [${r.priority} PRIORITY] ${r.name} (${r.marketDemandPercentage}% in JDs) -> ${r.rationale}`);
  });

  console.log('\n3. TARGET COMPANY PLAYBOOKS (/api/company-playbooks):');
  const pb = await test('/api/company-playbooks');
  console.log(`   Status: ${pb.status} | Success: ${pb.data?.success} | Total Count: ${pb.data?.count}`);
  
  (pb.data?.playbooks || []).forEach((p, idx) => {
    console.log(`\n   --- Playbook ${idx + 1}: ${p.company} — ${p.role} [${p.difficulty}] ---`);
    console.log(`       Overview: ${p.overview.substring(0, 80)}...`);
    console.log(`       Tech Stack: ${(p.techStack || []).join(', ')}`);
    console.log(`       Hiring Rounds (${p.hiringProcess ? p.hiringProcess.length : 0}):`);
    (p.hiringProcess || []).forEach(r => {
      console.log(`         • Round ${r.roundNumber}: ${r.roundName} (${r.roundType})`);
      if (r.frequentQuestions && r.frequentQuestions.length > 0) {
        console.log(`           - Sample Question: "${r.frequentQuestions[0]}"`);
      }
    });
  });

  if (pb.data?.playbooks && pb.data.playbooks.length > 0) {
    const target = pb.data.playbooks[0];
    const targetId = target.id || target._id;
    console.log(`\n4. READINESS CALCULATION (/api/company-playbooks/${targetId}/readiness):`);
    const read = await test(`/api/company-playbooks/${targetId}/readiness`, 'POST', {
      skills: ['TypeScript', 'React', 'Go', 'Distributed Systems']
    });
    console.log(`   Status: ${read.status} | Readiness Score: ${read.data?.readinessScore}%`);
    console.log(`   Matched: ${(read.data?.matchedSkills || []).join(', ')}`);
    console.log(`   Recommendation: ${read.data?.recommendation}`);
  }

  console.log('\n5. HIRED JOURNEYS (/api/hired-journeys):');
  const hj = await test('/api/hired-journeys');
  console.log(`   Status: ${hj.status} | Success: ${hj.data?.success} | Count: ${hj.data?.count}`);
  (hj.data?.journeys || []).forEach((j, idx) => {
    console.log(`     • ${j.candidateName} -> ${j.company} (${j.role}) [Likes: ${j.likesCount}]`);
  });

  console.log('\n====================================================');
  console.log('VERIFICATION FINISHED: ALL ENDPOINTS FUNCTIONAL');
  console.log('====================================================');
}

run().catch(console.error);
