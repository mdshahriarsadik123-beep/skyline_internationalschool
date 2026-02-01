// SkyLine International School Website Script
// Main JavaScript file with bilingual support and dynamic content

// Language Management
const LanguageManager = {
    currentLang: 'en',
    
    // Text content in both languages
    translations: {
        en: {
            // School Info
            schoolName: "SkyLine International School",
            schoolMotto: "Education for Global Excellence",
            
            // Navigation
            navHome: "Home",
            navAbout: "About Us",
            navAcademics: "Academics",
            navAdmissions: "Admissions",
            navTeachers: "Teachers & Staff",
            navGallery: "Gallery",
            navNotices: "Notice Board",
            navContact: "Contact Us",
            navResult: "Student Result Portal",
            
            // Hero Section
            heroTitle: "Welcome to SkyLine International School",
            heroSubtitle: "A premier educational institution fostering academic excellence, character development, and global citizenship.",
            heroBtnAdmissions: "Admissions Open",
            heroBtnResult: "Check Result",
            heroImageText: "School Campus",
            
            // Features
            featuresTitle: "Why Choose SkyLine?",
            feature1Title: "Global Curriculum",
            feature1Desc: "Internationally recognized curriculum blending local and global perspectives.",
            feature2Title: "Qualified Teachers",
            feature2Desc: "Experienced and dedicated faculty with advanced degrees and training.",
            feature3Title: "Modern Facilities",
            feature3Desc: "State-of-the-art laboratories, library, and sports facilities.",
            feature4Title: "Holistic Development",
            feature4Desc: "Focus on academic, physical, emotional, and social growth.",
            
            // About Section
            aboutTitle: "About SkyLine International School",
            aboutHistory: "Our History",
            aboutHistoryText: "SkyLine International School has grown to become one of the most respected educational institutions in the region. Our commitment to academic excellence and character development has shaped thousands of students into responsible global citizens.",
            aboutMission: "Our Mission",
            aboutMissionText: "To provide a comprehensive, high-quality education that empowers students to achieve their full potential, become lifelong learners, and contribute positively to society.",
            aboutVision: "Our Vision",
            aboutVisionText: "To be a leading international school recognized for nurturing innovative thinkers, compassionate leaders, and engaged global citizens.",
            aboutImageText: "School History",
            
            // Academics Section
            academicsTitle: "Academics",
            levelPreSchool: "Pre-School",
            levelPreSchoolDesc: "Early childhood education focusing on play-based learning and social development for ages 3-5.",
            levelPrimary: "Primary School",
            levelPrimaryDesc: "Grades 1-5 with foundational curriculum in core subjects and introduction to arts and sciences.",
            levelMiddle: "Middle School",
            levelMiddleDesc: "Grades 6-8 with expanded curriculum, critical thinking development, and exploratory courses.",
            levelHigh: "High School",
            levelHighDesc: "Grades 9-12 with college-preparatory curriculum, advanced placement, and career guidance.",
            curriculumTitle: "Curriculum Overview",
            curriculumText: "Our curriculum follows international standards while incorporating local cultural context. We offer a balanced program that includes:",
            curriculumItem1: "Core subjects: Mathematics, Science, Languages, Social Studies",
            curriculumItem2: "Foreign language options: French, Mandarin, Arabic",
            curriculumItem3: "Arts and creative expression programs",
            curriculumItem4: "Physical education and sports development",
            curriculumItem5: "Technology and digital literacy integration",
            
            // Admissions Section
            admissionsTitle: "Admissions",
            admissionProcessTitle: "Admission Process",
            step1Title: "Inquiry",
            step1Desc: "Submit an inquiry form online or visit our campus.",
            step2Title: "Assessment",
            step2Desc: "Student assessment and family interview scheduled.",
            step3Title: "Documentation",
            step3Desc: "Submit required documents and previous academic records.",
            step4Title: "Enrollment",
            step4Desc: "Complete registration and fee payment to secure placement.",
            requirementsTitle: "Required Documents",
            reqDoc1: "Completed application form",
            reqDoc2: "Birth certificate (original and copy)",
            reqDoc3: "Previous school reports (last 2 years)",
            reqDoc4: "Passport-size photographs (4 copies)",
            reqDoc5: "Medical and immunization records",
            admissionFormTitle: "Admission Inquiry Form",
            formStudentName: "Student's Full Name *",
            formGrade: "Grade Applying For *",
            formSelectGrade: "Select Grade",
            formOptionPreSchool: "Pre-School",
            formOptionGrade1: "Grade 1",
            formOptionGrade2: "Grade 2",
            formOptionGrade3: "Grade 3",
            formOptionGrade4: "Grade 4",
            formOptionGrade5: "Grade 5",
            formParentName: "Parent/Guardian Name *",
            formEmail: "Email Address *",
            formPhone: "Phone Number *",
            formSubmitBtn: "Submit Inquiry",
            
            // Teachers Section
            teachersTitle: "Teachers & Staff",
            teachersSubtitle: "Meet our dedicated team of educators and support staff committed to student success.",
            categoryAll: "All",
            categoryAdmin: "Administration",
            categoryTeaching: "Teaching Faculty",
            categorySupport: "Support Staff",
            facultyEmptyTitle: "Faculty Information",
            facultyEmptyText: "Faculty profiles will be displayed here. Admin can add teacher and staff information through the management system.",
            
            // Gallery Section
            galleryTitle: "School Gallery",
            gallerySubtitle: "Visual highlights from our campus, events, and student activities.",
            galleryCategoryAll: "All Photos",
            galleryCategoryCampus: "Campus",
            galleryCategoryEvents: "Events",
            galleryCategorySports: "Sports",
            galleryCategoryActivities: "Activities",
            galleryEmptyTitle: "Photo Gallery",
            galleryEmptyText: "School photos will be displayed here. Admin can upload images through the management system.",
            
            // Notices Section
            noticesTitle: "Notice Board",
            noticesSubtitle: "Important announcements, events, and updates from the school administration.",
            noticeCategoryAll: "All Notices",
            noticeCategoryAcademic: "Academic",
            noticeCategoryEvent: "Events",
            noticeCategoryHoliday: "Holidays",
            noticesEmptyTitle: "No Notices Available",
            noticesEmptyText: "School notices will appear here. Admin can add notices through the management system.",
            
            // Contact Section
            contactTitle: "Contact Us",
            contactInfoTitle: "Get in Touch",
            contactAddressTitle: "Address",
            contactAddress: "Kamarpukur Bazar, Saidpukur",
            contactPhoneTitle: "Phone",
            contactEmailTitle: "Email",
            contactHoursTitle: "Office Hours",
            contactHours: "Sunday-Thursday: 8:00 AM - 4:00 PM",
            mapText: "Interactive map will be displayed here",
            contactFormTitle: "Send us a Message",
            contactFormName: "Your Name *",
            contactFormEmail: "Email Address *",
            contactFormSubject: "Subject *",
            contactFormMessage: "Message *",
            contactFormSubmit: "Send Message",
            
            // Result Portal Section
            resultTitle: "Student Result Portal",
            resultSubtitle: "Check your academic results securely using your student credentials.",
            resultInstructionsTitle: "How to Check Results",
            resultStep1: "Enter your Student ID or Roll Number",
            resultStep2: "Select your Class/Grade",
            resultStep3: "Click 'Check Result' to view your academic performance",
            resultStep4: "Contact the administration office if you face any issues",
            resultNote1: "Note:",
            resultNote1Text: "Results are updated after each examination cycle.",
            resultNote2: "Privacy:",
            resultNote2Text: "Your result information is secure and only accessible with proper credentials.",
            resultCheckerTitle: "Check Your Result",
            resultFormStudentId: "Student ID / Roll Number *",
            resultFormClass: "Class *",
            resultFormSelectClass: "Select Class",
            resultFormClass1: "Class 1",
            resultFormClass2: "Class 2",
            resultFormClass3: "Class 3",
            resultFormClass4: "Class 4",
            resultFormClass5: "Class 5",
            resultFormClass6: "Class 6",
            resultFormClass7: "Class 7",
            resultFormClass8: "Class 8",
            resultFormCheck: "Check Result",
            resultEmptyTitle: "No Result Data",
            resultEmptyText: "Enter your Student ID and Class to check your result. Results are fetched from the secure database.",
            resultNotFound: "Result not available. Please check your credentials or contact administration.",
            
            // Footer
            footerMotto: "Excellence in Education Since 2026",
            footerQuickLinks: "Quick Links",
            footerResources: "Resources",
            footerContact: "Contact Info",
            footerCopyright: "© 2026 SkyLine International School. All rights reserved.",
            
            // Form Messages
            formSuccess: "Form submitted successfully! We will contact you soon.",
            formError: "There was an error submitting the form. Please try again.",
            resultSuccess: "Result loaded successfully!",
            resultError: "Unable to fetch result. Please check your credentials."
        },
        
        bn: {
            // School Info
            schoolName: "স্কাইলাইন ইন্টারন্যাশনাল স্কুল",
            schoolMotto: "বৈশ্বিক উৎকর্ষের জন্য শিক্ষা",
            
            // Navigation
            navHome: "হোম",
            navAbout: "আমাদের সম্পর্কে",
            navAcademics: "একাডেমিক্স",
            navAdmissions: "ভর্তি",
            navTeachers: "শিক্ষক ও কর্মচারী",
            navGallery: "গ্যালারি",
            navNotices: "নোটিস বোর্ড",
            navContact: "যোগাযোগ",
            navResult: "ছাত্র ফলাফল পোর্টাল",
            
            // Hero Section
            heroTitle: "স্কাইলাইন ইন্টারন্যাশনাল স্কুলে স্বাগতম",
            heroSubtitle: "একটি শীর্ষস্থানীয় শিক্ষা প্রতিষ্ঠান যা একাডেমিক উৎকর্ষ, চরিত্র গঠন এবং বৈশ্বিক নাগরিকত্বকে উৎসাহিত করে।",
            heroBtnAdmissions: "ভর্তি চলছে",
            heroBtnResult: "ফলাফল দেখুন",
            heroImageText: "স্কুল ক্যাম্পাস",
            
            // Features
            featuresTitle: "কেন স্কাইলাইন বেছে নেবেন?",
            feature1Title: "বৈশ্বিক পাঠ্যক্রম",
            feature1Desc: "আন্তর্জাতিকভাবে স্বীকৃত পাঠ্যক্রম যা স্থানীয় ও বৈশ্বিক দৃষ্টিভঙ্গি মিশ্রিত করে।",
            feature2Title: "যোগ্য শিক্ষক",
            feature2Desc: "অভিজ্ঞ এবং নিবেদিত শিক্ষকমণ্ডলী যাদের উন্নত ডিগ্রি এবং প্রশিক্ষণ রয়েছে।",
            feature3Title: "আধুনিক সুবিধা",
            feature3Desc: "আধুনিক ল্যাবরেটরি, গ্রন্থাগার এবং ক্রীড়া সুবিধা।",
            feature4Title: "সম্পূর্ণ ব্যক্তিত্ব বিকাশ",
            feature4Desc: "একাডেমিক, শারীরিক, মানসিক এবং সামাজিক বিকাশের উপর ফোকাস।",
            
            // About Section
            aboutTitle: "স্কাইলাইন ইন্টারন্যাশনাল স্কুল সম্পর্কে",
            aboutHistory: "আমাদের ইতিহাস",
            aboutHistoryText: "২০২৬ সালে প্রতিষ্ঠিত, স্কাইলাইন ইন্টারন্যাশনাল স্কুল অঞ্চলের অন্যতম সম্মানিত শিক্ষা প্রতিষ্ঠানে পরিণত হয়েছে। একাডেমিক উৎকর্ষ এবং চরিত্র গঠনের প্রতি আমাদের অঙ্গীকার হাজার হাজার শিক্ষার্থীকে দায়িত্বশীল বিশ্ব নাগরিক হিসেবে গড়ে তুলেছে।",
            aboutMission: "আমাদের মিশন",
            aboutMissionText: "একটি ব্যাপক, উচ্চ-মানের শিক্ষা প্রদান করা যা শিক্ষার্থীদের তাদের পূর্ণ সম্ভাবনা অর্জন করতে, আজীবন শিক্ষার্থী হতে এবং সমাজের ইতিবাচক অবদান রাখতে সক্ষম করে।",
            aboutVision: "আমাদের ভিশন",
            aboutVisionText: "অভিনব চিন্তাবিদ, সহানুভূতিশীল নেতা এবং সম্পৃক্ত বিশ্ব নাগরিক গড়ে তোলার জন্য স্বীকৃত একটি শীর্ষস্থানীয় আন্তর্জাতিক স্কুল হওয়া।",
            aboutImageText: "স্কুলের ইতিহাস",
            
            // Academics Section
            academicsTitle: "একাডেমিক্স",
            levelPreSchool: "প্রি-স্কুল",
            levelPreSchoolDesc: "৩-৫ বছর বয়সের জন্য খেলাভিত্তিক শিখন এবং সামাজিক বিকাশের উপর ফোকাস সহ প্রাথমিক শৈশব শিক্ষা।",
            levelPrimary: "প্রাথমিক স্কুল",
            levelPrimaryDesc: "শ্রেণি ১-৫ যেখানে মূল বিষয়গুলিতে মৌলিক পাঠ্যক্রম এবং কলা ও বিজ্ঞানের পরিচিতি রয়েছে।",
            levelMiddle: "মাধ্যমিক স্কুল",
            levelMiddleDesc: "শ্রেণি ৬-৮ যেখানে সম্প্রসারিত পাঠ্যক্রম, সমালোচনামূলক চিন্তাভাবনার বিকাশ এবং অন্বেষণমূলক কোর্স রয়েছে।",
            levelHigh: "উচ্চ মাধ্যমিক স্কুল",
            curriculumTitle: "পাঠ্যক্রমের ওভারভিউ",
            curriculumText: "আমাদের পাঠ্যক্রম স্থানীয় সাংস্কৃতিক প্রসঙ্গকে অন্তর্ভুক্ত করার সময় আন্তর্জাতিক মান অনুসরণ করে। আমরা একটি সুষম প্রোগ্রাম অফার করি যার মধ্যে রয়েছে:",
            curriculumItem1: "মূল বিষয়: গণিত, বিজ্ঞান, ভাষা, সমাজবিদ্যা",
            curriculumItem2: "বিদেশী ভাষার বিকল্প: ফ্রেঞ্চ, মান্দারিন, আরবি",
            curriculumItem3: "কলা ও সৃজনশীল অভিব্যক্তি প্রোগ্রাম",
            curriculumItem4: "শারীরিক শিক্ষা এবং ক্রীড়া বিকাশ",
            curriculumItem5: "প্রযুক্তি এবং ডিজিটাল সাক্ষরতা একীকরণ",
            
            // Admissions Section
            admissionsTitle: "ভর্তি",
            admissionProcessTitle: "ভর্তি প্রক্রিয়া",
            step1Title: "অনুসন্ধান",
            step1Desc: "অনলাইনে একটি অনুসন্ধান ফর্ম জমা দিন বা আমাদের ক্যাম্পাস পরিদর্শন করুন।",
            step2Title: "মূল্যায়ন",
            step2Desc: "শিক্ষার্থী মূল্যায়ন এবং পরিবারের সাক্ষাৎকার নির্ধারিত।",
            step3Title: "নথিপত্র",
            step3Desc: "প্রয়োজনীয় নথি এবং পূর্ববর্তী একাডেমিক রেকর্ড জমা দিন।",
            step4Title: "নিবন্ধন",
            step4Desc: "স্থান নিশ্চিত করতে নিবন্ধন এবং ফি প্রদান সম্পূর্ণ করুন।",
            requirementsTitle: "প্রয়োজনীয় নথিপত্র",
            reqDoc1: "সম্পূর্ণ আবেদন ফর্ম",
            reqDoc2: "জন্ম শংসাপত্র (মূল এবং কপি)",
            reqDoc3: "পূর্ববর্তী স্কুল রিপোর্ট (গত ২ বছর)",
            reqDoc4: "পাসপোর্ট সাইজের ছবি (৪ কপি)",
            reqDoc5: "চিকিৎসা এবং টিকাদান রেকর্ড",
            admissionFormTitle: "ভর্তি অনুসন্ধান ফর্ম",
            formStudentName: "শিক্ষার্থীর পূর্ণ নাম *",
            formGrade: "যে শ্রেণীর জন্য আবেদন করছেন *",
            formSelectGrade: "শ্রেণী নির্বাচন করুন",
            formOptionPreSchool: "প্রি-স্কুল",
            formOptionGrade1: "গ্রেড ১",
            formOptionGrade2: "গ্রেড ২",
            formOptionGrade3: "গ্রেড ৩",
            formOptionGrade4: "গ্রেড ৪",
            formOptionGrade5: "গ্রেড ৫",
            formParentName: "পিতামাতা/অভিভাবকের নাম *",
            formEmail: "ইমেইল ঠিকানা *",
            formPhone: "ফোন নম্বর *",
            formSubmitBtn: "অনুসন্ধান জমা দিন",
            
            // Teachers Section
            teachersTitle: "শিক্ষক ও কর্মচারী",
            teachersSubtitle: "শিক্ষার্থীদের সাফল্যের জন্য নিবেদিত আমাদের শিক্ষক এবং সহায়ক কর্মীদের সাথে পরিচিত হোন।",
            categoryAll: "সব",
            categoryAdmin: "প্রশাসন",
            categoryTeaching: "শিক্ষণ অনুষদ",
            categorySupport: "সহায়ক কর্মী",
            facultyEmptyTitle: "অনুষদ তথ্য",
            facultyEmptyText: "অনুষদ প্রোফাইল এখানে প্রদর্শিত হবে। প্রশাসক ম্যানেজমেন্ট সিস্টেমের মাধ্যমে শিক্ষক ও কর্মী তথ্য যোগ করতে পারবেন।",
            
            // Gallery Section
            galleryTitle: "স্কুল গ্যালারি",
            gallerySubtitle: "আমাদের ক্যাম্পাস, ইভেন্ট এবং শিক্ষার্থী কার্যক্রম থেকে চাক্ষুষ হাইলাইটস।",
            galleryCategoryAll: "সব ছবি",
            galleryCategoryCampus: "ক্যাম্পাস",
            galleryCategoryEvents: "ইভেন্ট",
            galleryCategorySports: "ক্রীড়া",
            galleryCategoryActivities: "কার্যক্রম",
            galleryEmptyTitle: "ফটো গ্যালারি",
            galleryEmptyText: "স্কুলের ছবি এখানে প্রদর্শিত হবে। প্রশাসক ম্যানেজমেন্ট সিস্টেমের মাধ্যমে ছবি আপলোড করতে পারবেন।",
            
            // Notices Section
            noticesTitle: "নোটিস বোর্ড",
            noticesSubtitle: "স্কুল প্রশাসন থেকে গুরুত্বপূর্ণ ঘোষণা, ইভেন্ট এবং আপডেট।",
            noticeCategoryAll: "সব নোটিস",
            noticeCategoryAcademic: "একাডেমিক",
            noticeCategoryEvent: "ইভেন্ট",
            noticeCategoryHoliday: "ছুটি",
            noticesEmptyTitle: "কোন নোটিস নেই",
            noticesEmptyText: "স্কুল নোটিস এখানে দেখা যাবে। প্রশাসক ম্যানেজমেন্ট সিস্টেমের মাধ্যমে নোটিস যোগ করতে পারবেন।",
            
            // Contact Section
            contactTitle: "যোগাযোগ করুন",
            contactInfoTitle: "যোগাযোগ করুন",
            contactAddressTitle: "ঠিকানা",
            contactAddress: "কামারপুকুর বাজার, সৈয়দপুর ",
            contactPhoneTitle: "ফোন",
            contactEmailTitle: "ইমেইল",
            contactHoursTitle: "অফিস সময়",
            contactHours: "রবি-বৃহস্পতিবার: সকাল ৮:০০ - বিকাল ৪:০০",
            mapText: "ইন্টারেক্টিভ মানচিত্র এখানে প্রদর্শিত হবে",
            contactFormTitle: "আমাদের একটি বার্তা পাঠান",
            contactFormName: "আপনার নাম *",
            contactFormEmail: "ইমেইল ঠিকানা *",
            contactFormSubject: "বিষয় *",
            contactFormMessage: "বার্তা *",
            contactFormSubmit: "বার্তা পাঠান",
            
            // Result Portal Section
            resultTitle: "ছাত্র ফলাফল পোর্টাল",
            resultSubtitle: "আপনার ছাত্র কৃতিত্ব ব্যবহার করে নিরাপদে আপনার একাডেমিক ফলাফল পরীক্ষা করুন।",
            resultInstructionsTitle: "ফলাফল কীভাবে পরীক্ষা করবেন",
            resultStep1: "আপনার ছাত্র আইডি বা রোল নম্বর লিখুন",
            resultStep2: "আপনার শ্রেণী/গ্রেড নির্বাচন করুন",
            resultStep3: "আপনার একাডেমিক পারফরম্যান্স দেখতে 'ফলাফল পরীক্ষা করুন' ক্লিক করুন",
            resultStep4: "আপনি যদি কোন সমস্যার সম্মুখীন হন তবে প্রশাসন অফিসে যোগাযোগ করুন",
            resultNote1: "নোট:",
            resultNote1Text: "প্রতিটি পরীক্ষা চক্রের পরে ফলাফল আপডেট করা হয়।",
            resultNote2: "গোপনীয়তা:",
            resultNote2Text: "আপনার ফলাফল তথ্য সুরক্ষিত এবং শুধুমাত্র সঠিক কৃতিত্বের মাধ্যমে অ্যাক্সেসযোগ্য।",
            resultCheckerTitle: "আপনার ফলাফল পরীক্ষা করুন",
            resultFormStudentId: "ছাত্র আইডি / রোল নম্বর *",
            resultFormClass: "শ্রেণী *",
            resultFormSelectClass: "শ্রেণী নির্বাচন করুন",
            resultFormClass1: "শ্রেণী ১",
            resultFormClass2: "শ্রেণী ২",
            resultFormClass3: "শ্রেণী ৩",
            resultFormClass4: "শ্রেণী ৪",
            resultFormClass5: "শ্রেণী ৫",
            resultFormClass6: "শ্রেণী ৬",
            resultFormClass7: "শ্রেণী ৭",
            resultFormClass8: "শ্রেণী ৮",
            resultFormCheck: "ফলাফল পরীক্ষা করুন",
            resultEmptyTitle: "কোন ফলাফল ডেটা নেই",
            resultEmptyText: "আপনার ফলাফল পরীক্ষা করতে আপনার ছাত্র আইডি এবং শ্রেণী লিখুন। ফলাফল সুরক্ষিত ডাটাবেস থেকে পাওয়া যায়।",
            resultNotFound: "ফলাফল পাওয়া যায়নি। দয়া করে আপনার কৃতিত্ব পরীক্ষা করুন বা প্রশাসনের সাথে যোগাযোগ করুন।",
            
            // Footer
            footerMotto: "২০২৬ সাল থেকে শিক্ষায় উৎকর্ষ",
            footerQuickLinks: "দ্রুত লিংক",
            footerResources: "রিসোর্স",
            footerContact: "যোগাযোগ তথ্য",
            footerCopyright: "© ২০২৬ স্কাইলাইন ইন্টারন্যাশনাল স্কুল। সর্বস্বত্ব সংরক্ষিত।",
            
            // Form Messages
            formSuccess: "ফর্ম সফলভাবে জমা হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
            formError: "ফর্ম জমা দিতে ত্রুটি হয়েছে। দয়া করে আবার চেষ্টা করুন।",
            resultSuccess: "ফলাফল সফলভাবে লোড হয়েছে!",
            resultError: "ফলাফল আনতে অক্ষম। দয়া করে আপনার কৃতিত্ব পরীক্ষা করুন।"
        }
    },
    
    // Initialize language
    init() {
        // Check for saved language preference
        const savedLang = localStorage.getItem('skyline_lang');
        if (savedLang && (savedLang === 'en' || savedLang === 'bn')) {
            this.currentLang = savedLang;
        }
        
        // Apply current language
        this.applyLanguage();
        
        // Set up language toggle buttons
        this.setupLanguageToggles();
    },
    
    // Apply current language to all elements with data-key attribute
    applyLanguage() {
        // Update body class for font
        document.body.classList.toggle('bangla', this.currentLang === 'bn');
        
        // Update all elements with data-key
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-key');
            if (this.translations[this.currentLang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = this.translations[this.currentLang][key];
                } else if (element.tagName === 'OPTION') {
                    element.textContent = this.translations[this.currentLang][key];
                } else {
                    element.textContent = this.translations[this.currentLang][key];
                }
            }
        });
        
        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === this.currentLang);
        });
        
        document.querySelectorAll('.lang-btn-sm').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === this.currentLang);
        });
        
        // Save preference
        localStorage.setItem('skyline_lang', this.currentLang);
    },
    
    // Set up language toggle buttons
    setupLanguageToggles() {
        document.querySelectorAll('.lang-btn, .lang-btn-sm').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                if (lang !== this.currentLang) {
                    this.currentLang = lang;
                    this.applyLanguage();
                }
            });
        });
    },
    
    // Get translation for a specific key
    getText(key) {
        return this.translations[this.currentLang][key] || key;
    }
};

// Navigation Manager
const NavigationManager = {
    init() {
        // Set up navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Get target section
                const targetId = link.getAttribute('href').substring(1);
                this.showSection(targetId);
                
                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Close mobile menu if open
                const navbar = document.getElementById('navbar');
                if (navbar.classList.contains('active')) {
                    navbar.classList.remove('active');
                }
            });
        });
        
        // Set up mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                const navbar = document.getElementById('navbar');
                navbar.classList.toggle('active');
            });
        }
        
        // Show home section by default
        this.showSection('home');
    },
    
    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.page-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Scroll to top of section
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
};

// Form Manager
const FormManager = {
    init() {
        // Admission form
        const admissionForm = document.getElementById('admissionForm');
        if (admissionForm) {
            admissionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAdmissionForm();
            });
        }
        
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm();
            });
        }
        
        // Result form
        const resultForm = document.getElementById('resultForm');
        if (resultForm) {
            resultForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleResultForm();
            });
        }
    },
    
    handleAdmissionForm() {
        const form = document.getElementById('admissionForm');
        const messageDiv = document.getElementById('admissionFormMessage');
        
        // Simple validation
        const studentName = document.getElementById('studentName').value.trim();
        const grade = document.getElementById('grade').value;
        const parentName = document.getElementById('parentName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        if (!studentName || !grade || !parentName || !email || !phone) {
            this.showFormMessage(messageDiv, LanguageManager.getText('formError'), 'error');
            return;
        }
        
        // In a real implementation, this would send data to a server
        // For now, just show success message
        this.showFormMessage(messageDiv, LanguageManager.getText('formSuccess'), 'success');
        form.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    },
    
    handleContactForm() {
        const form = document.getElementById('contactForm');
        const messageDiv = document.getElementById('contactFormMessage');
        
        // Simple validation
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        if (!name || !email || !subject || !message) {
            this.showFormMessage(messageDiv, LanguageManager.getText('formError'), 'error');
            return;
        }
        
        // In a real implementation, this would send data to a server
        // For now, just show success message
        this.showFormMessage(messageDiv, LanguageManager.getText('formSuccess'), 'success');
        form.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    },
    
    handleResultForm() {
        const studentId = document.getElementById('studentId').value.trim();
        const studentClass = document.getElementById('studentClass').value;
        const resultDisplay = document.getElementById('resultDisplay');
        
        if (!studentId || !studentClass) {
            this.showResultMessage(LanguageManager.getText('resultError'), 'error');
            return;
        }
        
        // Show loading
        this.showLoading(true);
        
        // Simulate API call delay
        setTimeout(() => {
            // In a real implementation, this would fetch from a database
            // For now, always show "result not found" as per requirements
            this.displayNoResult();
            this.showLoading(false);
        }, 1000);
    },
    
    displayNoResult() {
        const resultDisplay = document.getElementById('resultDisplay');
        resultDisplay.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-circle" style="color: var(--danger-color);"></i>
                <h3>${LanguageManager.getText('resultNotFound')}</h3>
                <p>${LanguageManager.getText('resultEmptyText')}</p>
            </div>
        `;
    },
    
    showFormMessage(element, message, type) {
        element.textContent = message;
        element.className = `form-message ${type}`;
        element.style.display = 'block';
    },
    
    showResultMessage(message, type) {
        const resultDisplay = document.getElementById('resultDisplay');
        resultDisplay.innerHTML = `
            <div class="form-message ${type}" style="display: block;">
                ${message}
            </div>
        `;
    },
    
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (show) {
            loadingOverlay.style.display = 'flex';
        } else {
            loadingOverlay.style.display = 'none';
        }
    }
};

// Faculty & Gallery Filter
const FilterManager = {
    init() {
        // Faculty filter
        const facultyButtons = document.querySelectorAll('.faculty-category-btn');
        facultyButtons.forEach(button => {
            button.addEventListener('click', () => {
                facultyButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                // In a real implementation, this would filter faculty members
            });
        });
        
        // Gallery filter
        const galleryButtons = document.querySelectorAll('.gallery-category-btn');
        galleryButtons.forEach(button => {
            button.addEventListener('click', () => {
                galleryButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                // In a real implementation, this would filter gallery images
            });
        });
        
        // Notice filter
        const noticeCategories = document.querySelectorAll('.notice-category');
        noticeCategories.forEach(category => {
            category.addEventListener('click', () => {
                noticeCategories.forEach(cat => cat.classList.remove('active'));
                category.classList.add('active');
                // In a real implementation, this would filter notices
            });
        });
    }
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    LanguageManager.init();
    NavigationManager.init();
    FormManager.init();
    FilterManager.init();
    
    // Set current year in copyright
    const yearElement = document.querySelector('[data-key="footerCopyright"]');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2023', currentYear);
    }
});