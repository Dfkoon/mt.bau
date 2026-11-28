// Mapping between course names and their corresponding quiz IDs
// This allows linking from Study Materials to Quiz page
// We use course names because IDs in coursesData are numeric (1, 2, 3...)

export const courseNameToQuizMapping = {
    // --- College Mandatory ---
    // Programming
    'Object Oriented Programming': 'oop',
    'برمجة موجهة للكائنات': 'oop',
    'AI Programming': 'ai_programming',
    'برمجة الذكاء الاصطناعي': 'ai_programming',
    
    // Data & Algorithms
    'Databases': 'databases',
    'قواعد بيانات': 'databases',
    'Data Structures': 'data_structures',
    'هياكل بيانات': 'data_structures',
    'هياكل البيانات': 'data_structures',
    'Algorithms Analysis and Design': 'algorithms',
    'Analysis and Design of Algorithms': 'algorithms',
    'تحليل وتصميم وخوارزميات': 'algorithms',
    'تحليل وتصميم الخوارزميات': 'algorithms',
    'تحليل وتصميم وارزميات': 'algorithms',
    
    // Systems & Hardware
    'Digital Logic Design': 'digital_logic_design',
    'تصميم المنطق الرقمي': 'digital_logic_design',
    'Operating Systems for Engineering': 'operating_systems',
    'نظم تشغيل الهندسة': 'operating_systems',
    'نظم تشغيل الهندس': 'operating_systems',
    'Computer Networks (1)': 'comp_networks_1',
    'شبكات حاسوب (1)': 'comp_networks_1',
    'Principles of Information Security and Cyberspace': 'info_security',
    'مبادئ أمن المعلومات والفضاء الإلكتروني': 'info_security',

    // Mathematics & Science
    'Calculus (1)': 'calculus_1',
    'التفاضل والتكامل (1)': 'calculus_1',
    'Calculus (2)': 'calculus_2',
    'التفاضل والتكامل (2)': 'calculus_2',
    'Numerical Analysis Principles': 'numerical_analysis',
    'مبادئ التحليل العددي': 'numerical_analysis',
    'مبادئ تحليل عددي': 'numerical_analysis',
    'Discrete Mathematics': 'discrete_math',
    'رياضيات متقطعة': 'discrete_math',
    'هياكل الرياضيات المنفصلة': 'discrete_math',
    'هياكل الرياضيات المنفصلةة': 'discrete_math',
    'Probability and Statistics': 'prob_stats',
    'الاحتمالات والإحصاء': 'prob_stats',

    // --- University Mandatory ---
    'Computer Skills and E-Learning': 'comp_skills',
    'مهارات الحاسوب والتعليم الإلكتروني': 'comp_skills',
    'Applied English (1)': 'applied_english_101',
    'اللغة الإنجليزية التطبيقية (1)': 'applied_english_101',
    'Applied English (2)': 'applied_english_102',
    'اللغة الإنجليزية التطبيقية (2)': 'applied_english_102',
    'Innovation, Entrepreneurship and Creativity': 'entrepreneurship',
    'الابتكار والريادة والإبداع': 'entrepreneurship',
    'Entrepreneurship and Innovation (English)': 'entrepreneurship',
    'الريادة والابتكار (باللغة الإنجليزية)': 'entrepreneurship',
    'Military Sciences': 'military_science',
    'العلوم العسكرية': 'military_science',

    // --- University Optional ---
    'Islamic Culture': 'islam_and_life',
    'الثقافة الإسلامية': 'islam_and_life',
    'Introduction to Psychology': 'psych_basics',
    'مدخل إلى علم النفس': 'psych_basics',
    'Digital Society': 'digital_society',
    'مجتمع رقمي': 'digital_society',

    // --- Specialized Electives ---
    'Machine Learning': 'machine_learning',
    'Machine learning': 'machine_learning',
    'تعلم الآلة': 'machine_learning',
    'تعلم الآل': 'machine_learning',
    'تعلم الآلةه': 'machine_learning',
    'Machine Learning Lab': 'ml_lab',
    'مختبر تعلم الآلة': 'ml_lab',
    'مختبر تعلم الآل': 'ml_lab',
    'IoT and its Security': 'cyber_iot',
    'انترنت الأشياء وأمنها': 'cyber_iot',
    'إنترنت الأشياء وأمنها': 'cyber_iot',
    'Biometrics and Security': 'biometrics_security',
    'أمن وقياسات بيولوجية': 'biometrics_security',
    'أمن وقياسات بيولوجي': 'biometrics_security',
    'Introduction to Law': 'intro_law',
    'مدخل إلى علم القانون': 'intro_law',
    'مدل الى علم القانون': 'intro_law',
    'Penal Code - General Section': 'criminal_law_general',
    'General Penal Code': 'criminal_law_general',
    'قانون العقوبات - القسم العام': 'criminal_law_general',
    'قانون العقوبات القسم العام': 'criminal_law_general',
    'قانون العقوبات قسم العام': 'criminal_law_general',
    'IT Crimes': 'information_technology_crimes',
    'جرائم تكنولوجيا المعلومات': 'information_technology_crimes',
    'جرائم التكنولوجيا المعلومات': 'information_technology_crimes',
    'Introduction to Unix': 'introduction_to_unix',
    'مقدمة إلى يونكس': 'introduction_to_unix',
    'AI Applications': 'ai_applications',
    'تطبيقات الذكاء الاصطناعي': 'ai_applications',
    
    // --- College Specific ---
    'Computer Skills (2) for Scientific Colleges': 'comp_skills_2_science',
    'مهارات حاسوب (2) لطلبة الكليات العلمية': 'comp_skills_2_science',
    'مهارات حاسوب (2) لطلبة الكليات العلميةةة': 'comp_skills_2_science',
    
    // --- Information Retrieval Systems ---
    'Information Retrieval Systems': 'information_retrieval',
    'Information Retrieval': 'information_retrieval',
    'نظم استرجاع المعلومات': 'information_retrieval',
    'نظم استرجاع معلومات': 'information_retrieval',
    'استرجاع المعلومات': 'information_retrieval',

    // --- Operating Systems for Digital Forensics ---
    'Operating Systems for Digital Forensics': 'df_operating_systems',
    'نظم تشغيل للتحقيقات الجنائية': 'df_operating_systems',
    'نظم تشغيل للتحقيقات الجنائي': 'df_operating_systems',
    'نظم تشغيل للتحقيقات الجنائي الرقمي': 'df_operating_systems',
    'Network Forensics': 'df_network_forensics',
    'التحقيقات الجنائية في الشبكات': 'df_network_forensics',
    'تحقيقات جنائي في الشبكات': 'df_network_forensics',

    // --- Principles of Cybersecurity ---
    'Principles of Cybersecurity': 'principles_of_cybersecurity',
    'مبادئ أمن سيبراني': 'principles_of_cybersecurity',
    'مبادئ الأمن السيبراني': 'principles_of_cybersecurity',
};

// Helper function to get quiz ID for a course by its name
export const getQuizForCourse = (course) => {
    if (!course) return null;

    // Try to match using course name in both languages
    const arabicName = course.name;
    const englishName = course.nameEn || course.name;

    return courseNameToQuizMapping[arabicName] || courseNameToQuizMapping[englishName] || null;
};
