const path = require("path");

// Controller for handling page requests

// Home page controller
exports.getHomePage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "index.html"));
};

// main page controller
exports.getMainPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "main.html"));
};

// Profile page controller
exports.getProfilePage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "profile.html"));
};

// Admin page controller
exports.getAdminPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "admin.html"));
};

// checkout page controller
exports.getcheckoutPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "checkout.html"));
};

// Courses page controller
exports.getCoursesPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "courses.html"));
};
// Courses Details page controller
exports.getCoursesDetailsPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "course-details.html"));
};

// Certificate page controller
exports.getCertificatePage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "certificate.html"));
};

// Login page controller
exports.getLoginPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "login.html"));
};
// signup page controller
exports.getSignupPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "signup.html"));
};

// About page controller
exports.getAboutPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "about.html"));
};

// Contact page controller
exports.getContactPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views", "contact.html"));
};

// About Council controllers
// exports.getAgreementUnity = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "اتفاقيه الوحده الاقتصاديه.html"));
// };

// exports.getDecisionArabMarket = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "قرار انشاء السوق العربيه.html"));
// };

// exports.getAgreementPrivileges = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "اتفاقيه المزايا.html"));
// };

// exports.getMinistriesSites = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "مواقع الوزارات.html"));
// };

// exports.getPastCouncil = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "المجلس الماضي.html"));
// };

// exports.getSecretariesGeneral = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس", "الامناء العامين.html"));
// };

// exports.getAchievementsAgreements = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس/انجازات المجلس", "الاتفاقيات.html"));
// };

// exports.getAchievementsConferences = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس/انجازات المجلس", "المؤتمرات.html"));
// };

// exports.getGreenEconomyMeetings = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس/اللجنه الاستشاريه للاقتصاد الاخضر", "اجتماعات اللجنه.html"));
// };

// exports.getGreenEconomySystem = (req, res) => {
//   res.sendFile(path.join(__dirname, "../views/عن المجلس/اللجنه الاستشاريه للاقتصاد الاخضر", "النظام الاساسي.html"));
// };

// 404 Error page controller
exports.get404Page = (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "../views", "404.html"));
};

// Handle any other routes (catch-all for 404)
exports.handleNotFound = (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "../views", "404.html"));
};
