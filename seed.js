const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Company = require('./models/Company');

dotenv.config();

const companiesData = [
  { name: "TechCorp", location: "Bangalore", industry: "IT" },
  { name: "HealthPlus", location: "Hyderabad", industry: "Healthcare" },
  { name: "FinServe", location: "Mumbai", industry: "Finance" },
  { name: "EduNext", location: "Chennai", industry: "Education" },
  { name: "AutoMakers", location: "Pune", industry: "Automobile" },
  { name: "GreenEnergy", location: "Delhi", industry: "Energy" },
  { name: "Foodies", location: "Bangalore", industry: "Food & Beverage" },
  { name: "TravelEase", location: "Goa", industry: "Tourism" },
  { name: "BuildSmart", location: "Mumbai", industry: "Construction" },
  { name: "MediaWorks", location: "Hyderabad", industry: "Media" },
  { name: "CloudNet", location: "Bangalore", industry: "IT" },
  { name: "HealthCarePro", location: "Chennai", industry: "Healthcare" },
  { name: "EduGlobal", location: "Delhi", industry: "Education" },
  { name: "FinTechSolutions", location: "Mumbai", industry: "Finance" },
  { name: "AutoDrive", location: "Pune", industry: "Automobile" },
  { name: "SolarTech", location: "Bangalore", industry: "Energy" },
  { name: "FoodiesHub", location: "Goa", industry: "Food & Beverage" },
  { name: "TravelWorld", location: "Delhi", industry: "Tourism" },
  { name: "ConstructPlus", location: "Hyderabad", industry: "Construction" },
  { name: "MediaStar", location: "Chennai", industry: "Media" },
  { name: "NetCloud", location: "Mumbai", industry: "IT" },
  { name: "CareWell", location: "Bangalore", industry: "Healthcare" },
  { name: "LearnHub", location: "Goa", industry: "Education" },
  { name: "FinancePros", location: "Delhi", industry: "Finance" },
  { name: "DriveAuto", location: "Pune", industry: "Automobile" },
  { name: "EnergyCorp", location: "Hyderabad", industry: "Energy" },
  { name: "FoodKing", location: "Chennai", industry: "Food & Beverage" },
  { name: "TravelMates", location: "Bangalore", industry: "Tourism" },
  { name: "BuildIt", location: "Mumbai", industry: "Construction" },
  { name: "MediaWorksPro", location: "Goa", industry: "Media" }
];

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log('MongoDB connected');

  // Insert only if collection is empty
  const count = await Company.countDocuments();
  if (count === 0) {
    await Company.insertMany(companiesData);
    console.log('Seeded 30 companies!');
  } else {
    console.log('Companies already exist, skipping seed.');
  }

  mongoose.connection.close();
}).catch(err => console.log(err));

