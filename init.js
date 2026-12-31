const mongoose = require('mongoose');
const Department = require('./models/department.js'); // adjust the path as necessary

mongoose.connect("mongodb://127.0.0.1:27017/grievance")
  .then(() => {
    console.log("MongoDB connected!");

    const departments = [
        {
          "departmentname": "Maharashtra State Electricity Distribution Co. Ltd.",
          "contact": "Number - 022 50897100 /1912 / 19120",
          "email": "customercare@mahadiscom.in",
          "address": "1) Hongkong Bank Building, M.G. Road, Fort, Mumbai-400001.\n2) Prakashgad, Plot No. G-9, Anant Kanekar Marg, Bandra (E), Mumbai–400051",
          "link": "https://www.mahadiscom.in/"
        },
        {
          "departmentname": "Forest Department - Head Office",
          "contact": "",
          "email": "pccfhoffngp@mahaforest.gov.in",
          "address": "3rd Floor Van Bhavan, Ramgiri Road, Civil Lines, Nagpur 440 001",
          "link": "https://mahaforest.gov.in/"
        },
        {
          "departmentname": "Forest Department - Wildlife Office",
          "contact": "",
          "email": "pccfwlngp@mahaforest.gov.in",
          "address": "3rd Floor, Van Bhavan, Ram Giri Road, Civil Lines, Nagpur 440 001",
          "link": "https://mahaforest.gov.in/"
        }
      ]
      ;

    return Department.insertMany(departments);
  })
  .then(res => {
    console.log("Departments added successfully!");
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("Error inserting departments:", err);
  });
