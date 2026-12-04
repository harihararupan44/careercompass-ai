const mongoose = require('mongoose');
const Company = require('../models/Company');
const CompanyPlaybook = require('../models/CompanyPlaybook');
const companiesPart1 = require('./companySeedDataPart1');
const companiesPart2 = require('./companySeedDataPart2');
const companiesPart3 = require('./companySeedDataPart3');

const allCompanies = [...companiesPart1, ...companiesPart2, ...companiesPart3];

/**
 * Seeds and upserts all 60 verified companies into MongoDB idempotently.
 * Also synchronizes CompanyPlaybook collection to guarantee zero 3-company bottlenecks.
 */
async function seedCompanies(force = false) {
  try {
    console.log(`Starting idempotent upsert of ${allCompanies.length} verified companies...`);
    let createdCount = 0;
    let updatedCount = 0;

    for (const compData of allCompanies) {
      const slug = compData.slug || compData.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      // Case-insensitive exact name or slug match
      const existing = await Company.findOne({
        $or: [
          { name: new RegExp(`^${compData.name.trim()}$`, 'i') },
          { slug: slug.toLowerCase() }
        ]
      });

      if (existing) {
        Object.assign(existing, compData, { slug, isActive: true });
        await existing.save();
        updatedCount++;
      } else {
        await Company.create({
          ...compData,
          slug,
          isActive: true
        });
        createdCount++;
      }

      // Also ensure a corresponding CompanyPlaybook exists for complete backward compatibility
      const existingPlaybook = await CompanyPlaybook.findOne({
        company: new RegExp(`^${compData.name.trim()}$`, 'i')
      });

      if (!existingPlaybook) {
        const rounds = (compData.interviewStages || []).map((st, idx) => ({
          roundNumber: st.roundNumber || idx + 1,
          roundName: st.roundName || `Round ${idx + 1}`,
          roundType: st.roundType || 'Technical',
          description: st.description || '',
          duration: st.duration || '45-60 mins',
          commonTopics: st.focusAreas || compData.reportedTopics || [],
          requiredSkills: compData.skills || []
        }));

        await CompanyPlaybook.create({
          company: compData.name,
          role: compData.commonJobFamilies?.[0] ? `${compData.commonJobFamilies[0]} Engineer` : 'Software Engineer',
          difficulty: compData.hiringCategory?.includes('Product') ? 'Medium' : 'Easy',
          experienceLevel: '0-3 YOE (Fresher & Junior Friendly)',
          overview: compData.description || `${compData.name} interview and hiring process guide.`,
          techStack: compData.skills || compData.techAreas || [],
          hiringProcess: rounds,
          commonTopics: compData.reportedTopics || [],
          requiredSkills: compData.skills || [],
          preparationRecommendations: [
            `Review ${compData.name} core products and engineering architecture`,
            'Master core programming language fundamentals and data structures',
            'Prepare STAR format stories for behavioral and culture rounds'
          ]
        });
      }
    }

    const totalCount = await Company.countDocuments({ isActive: true });
    const playbookCount = await CompanyPlaybook.countDocuments();
    console.log(`Companies Seed Complete: ${createdCount} created, ${updatedCount} updated. Total Active Companies: ${totalCount}. Total Playbooks: ${playbookCount}.`);
    return { count: totalCount, created: createdCount, updated: updatedCount, playbooks: playbookCount, seeded: true };
  } catch (error) {
    console.error('Error seeding companies:', error);
    throw error;
  }
}

module.exports = {
  allCompanies,
  seedCompanies
};
