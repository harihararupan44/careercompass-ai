const mongoose = require('mongoose');
const JobRole = require('../models/JobRole');
const rolesPart1 = require('./roleSeedDataPart1');
const rolesPart2 = require('./roleSeedDataPart2');
const rolesPart3 = require('./roleSeedDataPart3');
const rolesPart4 = require('./roleSeedDataPart4');

const allRoles = [...rolesPart1, ...rolesPart2, ...rolesPart3, ...rolesPart4];

/**
 * Seeds and upserts all structured job roles across 5 job families into MongoDB idempotently.
 */
async function seedRoles(force = false) {
  try {
    console.log(`Starting idempotent upsert of ${allRoles.length} structured job roles...`);
    let createdCount = 0;
    let updatedCount = 0;

    for (const roleData of allRoles) {
      const slug = roleData.slug || roleData.title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      const escapedTitle = roleData.title.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const existing = await JobRole.findOne({
        $or: [
          { title: new RegExp(`^${escapedTitle}$`, 'i') },
          { slug: slug.toLowerCase() }
        ]
      });

      if (existing) {
        Object.assign(existing, roleData, { slug, isActive: true });
        await existing.save();
        updatedCount++;
      } else {
        await JobRole.create({
          ...roleData,
          slug,
          isActive: true
        });
        createdCount++;
      }
    }

    const totalCount = await JobRole.countDocuments({ isActive: true });
    console.log(`Roles Seed Complete: ${createdCount} created, ${updatedCount} updated. Total Active Roles: ${totalCount}.`);
    return { count: totalCount, created: createdCount, updated: updatedCount, seeded: true };
  } catch (error) {
    console.error('Error seeding roles:', error);
    throw error;
  }
}

module.exports = {
  allRoles,
  seedRoles
};
