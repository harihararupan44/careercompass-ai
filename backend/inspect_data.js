const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Company = require('./models/Company');
const CompanyPlaybook = require('./models/CompanyPlaybook');
const InterviewQuestion = require('./models/InterviewQuestion');

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const compCount = await Company.countDocuments();
    const pbCount = await CompanyPlaybook.countDocuments();
    const qCount = await InterviewQuestion.countDocuments();
    console.log({ compCount, pbCount, qCount });
    const companies = await Company.find().select('name industry companySize slug').lean();
    console.log('Sample companies in DB (total ' + compCount + '):', companies.map(c => c.name));
    const playbooks = await CompanyPlaybook.find().select('company role difficulty').lean();
    console.log('Playbooks in DB (total ' + pbCount + '):', playbooks);
    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}
check();
