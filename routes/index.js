const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

// API Routes
const coursesApiRouter = require('./api/courses');
const authApiRouter = require('./api/auth');
router.use('/api/courses', coursesApiRouter);
router.use('/api/auth', authApiRouter);

// Home route - serves index.html
router.get('/', pageController.getHomePage);

// Courses page route
router.get('/courses', pageController.getCoursesPage);

// Certificate page route
router.get('/certificate', pageController.getCertificatePage);

// Login page route
router.get('/login', pageController.getLoginPage);

// main page route
router.get('/main', pageController.getMainPage);

// Profile page route
router.get('/profile', pageController.getProfilePage);

// Admin page route
router.get('/admin', pageController.getAdminPage);

// Checkout page route
router.get('/checkout', pageController.getcheckoutPage);

// Course details page route
router.get('/course-details', pageController.getCoursesDetailsPage);

// Signup page route
router.get('/signup', pageController.getSignupPage);

// About page route
router.get('/about', pageController.getAboutPage);

// Contact page route
router.get('/contact', pageController.getContactPage);

// About Council routes
router.get('/عن المجلس/اتفاقيه الوحده الاقتصاديه', pageController.getAgreementUnity);
router.get('/عن المجلس/قرار انشاء السوق العربيه', pageController.getDecisionArabMarket);
router.get('/عن المجلس/اتفاقيه المزايا', pageController.getAgreementPrivileges);
router.get('/عن المجلس/مواقع الوزارات', pageController.getMinistriesSites);
router.get('/عن المجلس/المجلس الماضي', pageController.getPastCouncil);
router.get('/عن المجلس/الامناء العامين', pageController.getSecretariesGeneral);
router.get('/عن المجلس/انجازات المجلس/الاتفاقيات', pageController.getAchievementsAgreements);
router.get('/عن المجلس/انجازات المجلس/المؤتمرات', pageController.getAchievementsConferences);
router.get('/عن المجلس/اللجنه الاستشاريه للاقتصاد الاخضر/اجتماعات اللجنه', pageController.getGreenEconomyMeetings);
router.get('/عن المجلس/اللجنه الاستشاريه للاقتصاد الاخضر/النظام الاساسي', pageController.getGreenEconomySystem);

// 404 route - serves 404.html
router.get('/404', pageController.get404Page);

// Export router
module.exports = router;
