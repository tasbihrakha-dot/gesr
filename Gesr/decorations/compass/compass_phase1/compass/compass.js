/* =====================================
   GESR - COMPASS INTERFACE
   ربط بوصلتي بتقدم المستخدم في جسر
===================================== */ 

(function () {
  "use strict";

  const islands = window.COMPASS_ISLANDS || [];

  const panel = document.getElementById("islandPanel");
  const title = document.getElementById("panelTitle");
  const kicker = document.getElementById("panelKicker");
  const description = document.getElementById("panelDescription");
  const status = document.getElementById("panelStatus");
  const action = document.getElementById("panelAction");
  const guide = document.getElementById("guideMessage");
  const progress = document.getElementById("worldProgress");
  const loading = document.getElementById("loadingMessage");
  const closeButton = document.getElementById("closePanel");

  let selected = null;
  // =====================================
// READ CAREER PROFILE FROM GESR
// =====================================

function getCareerProfile() {
    try {
        return JSON.parse(
            localStorage.getItem("gesrCareerProfile") || "null"
        );
    } catch (error) {
        return null;
    }
}

const careerProfile = getCareerProfile();
// =====================================
// SKILLS HOLOGRAM ELEMENTS
// =====================================

const skillsHologram = document.getElementById("skillsHologram");
const closeHologram = document.getElementById("closeHologram");

const profilePrimary = document.getElementById("profilePrimary");
const profileSecondary = document.getElementById("profileSecondary");

const hologramIntro = document.getElementById("hologramIntro");
// =====================================
// PROJECTS HOLOGRAM ELEMENTS
// =====================================

const projectsHologram = document.getElementById("projectsHologram");
const closeProjectsHologram = document.getElementById("closeProjectsHologram");
// إغلاق نافذة المشروعات
if (closeProjectsHologram && projectsHologram) {
    closeProjectsHologram.addEventListener("click", () => {
        projectsHologram.hidden = true;
    });
}
// =====================================
// ACHIEVEMENTS ISLAND
// =====================================

const achievementsHologram = document.getElementById("achievementsHologram");
const destinationHologram = document.getElementById("destinationHologram");
const closeDestinationHologram = document.getElementById("closeDestinationHologram");
// =====================================
// FUTURE DESTINATION ISLAND
// =====================================

const careerFields = document.getElementById("careerFields");

const careerJobsSection = document.getElementById("careerJobsSection");
const careerJobs = document.getElementById("careerJobs");

const careerJobDetails = document.getElementById("careerJobDetails");
const careerJobTitle = document.getElementById("careerJobTitle");
const careerJobDescription = document.getElementById("careerJobDescription");
const careerJobRequirements = document.getElementById("careerJobRequirements");
const careerWorkPlaces = document.getElementById("careerWorkPlaces");
// =====================================
// OFFICIAL CAREER WEBSITES
// =====================================

const careerWorkPlaceLinks = {

    // Technology
    "Amazon": "https://www.amazon.com/",
    "Microsoft": "https://www.microsoft.com/",
    "Google": "https://about.google/",
    "Netflix": "https://www.netflix.com/",
    "PayPal": "https://www.paypal.com/",
    "Meta": "https://www.meta.com/",
    "Shopify": "https://www.shopify.com/",
    "Apple": "https://www.apple.com/",
    "Samsung": "https://www.samsung.com/",
    "Uber": "https://www.uber.com/",
    "Careem": "https://www.careem.com/",
    "Cisco": "https://www.cisco.com/",
    "Palo Alto Networks": "https://www.paloaltonetworks.com/",
    "CrowdStrike": "https://www.crowdstrike.com/",
    "IBM": "https://www.ibm.com/",
    "Fortinet": "https://www.fortinet.com/",
    "Tenable": "https://www.tenable.com/",

    // Design and Creative
    "Adobe": "https://www.adobe.com/",
    "Canva": "https://www.canva.com/",
    "Nike": "https://www.nike.com/",
    "Coca-Cola": "https://www.coca-colacompany.com/",
    "Pentagram": "https://www.pentagram.com/",
    "Superside": "https://www.superside.com/",
    "Behance": "https://www.behance.net/",
    "99designs": "https://99designs.com/",
    "Figma": "https://www.figma.com/",
    "Airbnb": "https://www.airbnb.com/",
    "Disney": "https://thewaltdisneycompany.com/",
    "Pixar": "https://www.pixar.com/",
    "DreamWorks": "https://www.dreamworks.com/",

    // Remote Work
    "GitLab": "https://about.gitlab.com/",
    "Automattic": "https://automattic.com/",
    "Canonical": "https://canonical.com/",
    "Toptal": "https://www.toptal.com/",
    "Buffer": "https://buffer.com/",
    "HubSpot": "https://www.hubspot.com/",

    // Business and Accounting
    "Ogilvy": "https://www.ogilvy.com/",
    "Deloitte": "https://www.deloitte.com/",
    "PwC": "https://www.pwc.com/",
    "EY": "https://www.ey.com/",
    "KPMG": "https://kpmg.com/",
    "BDO": "https://www.bdo.global/",
    "Deel": "https://www.deel.com/",
    "Remote": "https://remote.com/",

    // Engineering
    "AECOM": "https://aecom.com/",
    "Bechtel": "https://www.bechtel.com/",
    "Arup": "https://www.arup.com/",
    "Orascom Construction": "https://orascom.com/",
    "Arab Contractors": "https://www.arabcont.com/",
    "Siemens": "https://www.siemens.com/",
    "Bosch": "https://www.bosch.com/",
    "General Electric": "https://www.ge.com/",
    "Schneider Electric": "https://www.se.com/",
    "ABB": "https://global.abb/",

    // Healthcare
    "Cleveland Clinic": "https://my.clevelandclinic.org/",
    "Mayo Clinic": "https://www.mayoclinic.org/",
    "NHS": "https://www.nhs.uk/",
    "Dar Al Fouad": "https://www.daralfouad.org/",
    "Saudi German Health": "https://saudigermanhealth.com/",
    "Teladoc Health": "https://www.teladochealth.com/",
    "Vezeeta": "https://www.vezeeta.com/",

    // Education
    "Khan Academy": "https://www.khanacademy.org/",
    "Coursera": "https://www.coursera.org/",
    "Udemy": "https://www.udemy.com/",
    "Pearson": "https://www.pearson.com/",
    "معارف": "https://www.maaref.com/",
    "Preply": "https://preply.com/",
    "Cambly": "https://www.cambly.com/",
    "Outschool": "https://outschool.com/",

    // Translation
    "RWS": "https://www.rws.com/",
    "TransPerfect": "https://www.transperfect.com/",
    "Lionbridge": "https://www.lionbridge.com/",
    "LanguageLine Solutions": "https://www.languageline.com/",
    "Welocalize": "https://www.welocalize.com/",
    "Gengo": "https://gengo.com/",
    "ProZ": "https://www.proz.com/",

    // Freelance Platforms
    "Upwork": "https://www.upwork.com/",
    "Freelancer": "https://www.freelancer.com/",
    "Fiverr": "https://www.fiverr.com/",
    "مستقل": "https://mostaql.com/",
    "خمسات": "https://khamsat.com/"

};

const careerRequirementDetails = document.getElementById("careerRequirementDetails");
const careerRequirementTitle = document.getElementById("careerRequirementTitle");
const careerRequirementDescription = document.getElementById("careerRequirementDescription");
const careerRequirementBranches = document.getElementById("careerRequirementBranches");
// =====================================
// CAREER FIELDS AND JOBS DATABASE
// =====================================

const careerFieldsData = [
    {
        id: "technology",
        name: "التكنولوجيا والبرمجة",
        icon: "💻",
        jobs: [
            {
                id: "frontend",
                title: "Frontend Developer",
                description: "مسؤول عن بناء واجهات المواقع والتطبيقات التي يتفاعل معها المستخدم.",
                requirements: [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Responsive Design",
                    "Git و GitHub"
                ]
            },
            {
                id: "backend",
                title: "Backend Developer",
                description: "مسؤول عن بناء الخوادم وقواعد البيانات والمنطق البرمجي للتطبيقات.",
                requirements: [
                    "لغة برمجة مثل JavaScript أو Python",
                    "Node.js أو إطار عمل مشابه",
                    "قواعد البيانات و SQL",
                    "REST APIs",
                    "Git و GitHub"
                ]
            },
            {
                id: "mobile",
                title: "Mobile App Developer",
                description: "تطوير تطبيقات الهواتف الذكية.",
                requirements: [
                    "Kotlin أو Java أو Dart",
                    "Android Studio أو Flutter",
                    "أساسيات البرمجة",
                    "التعامل مع APIs"
                ]
            },
            {
                id: "cybersecurity",
                title: "Cybersecurity Specialist",
                description: "حماية الأنظمة والشبكات والبيانات من الهجمات الإلكترونية.",
                requirements: [
                    "أساسيات الشبكات",
                    "Linux",
                    "أساسيات أمن المعلومات",
                    "تحليل الثغرات",
                    "مبادئ البرمجة"
                ]
            }
        ]
    },
    {
        id: "design",
        name: "التصميم والفنون",
        icon: "🎨",
        jobs: [
            {
                id: "graphic",
                title: "Graphic Designer",
                description: "تصميم الهويات البصرية والإعلانات والمواد التسويقية.",
                requirements: [
                    "مبادئ التصميم والألوان",
                    "Adobe Photoshop",
                    "Adobe Illustrator",
                    "Typography",
                    "الإبداع البصري"
                ]
            },
            {
                id: "uiux",
                title: "UI/UX Designer",
                description: "تصميم تجارب وواجهات سهلة ومريحة للمستخدم.",
                requirements: [
                    "Figma",
                    "مبادئ UI و UX",
                    "User Research",
                    "Wireframing",
                    "Prototyping"
                ]
            },
            {
                id: "motion",
                title: "Motion Graphic Designer",
                description: "إنشاء الرسوم المتحركة والمحتوى البصري المتحرك.",
                requirements: [
                    "مبادئ الحركة",
                    "Adobe After Effects",
                    "Adobe Illustrator",
                    "التوقيت البصري",
                    "الإبداع"
                ]
            }
        ]
    },
    {
        id: "business",
        name: "التجارة وإدارة الأعمال",
        icon: "📊",
        jobs: [
            {
                id: "marketing",
                title: "Digital Marketing Specialist",
                description: "تخطيط وتنفيذ الحملات التسويقية عبر المنصات الرقمية.",
                requirements: [
                    "أساسيات التسويق",
                    "تحليل البيانات",
                    "إدارة منصات التواصل",
                    "كتابة المحتوى",
                    "أدوات التسويق الرقمي"
                ]
            },
            {
                id: "accountant",
                title: "Accountant",
                description: "إدارة وتسجيل وتحليل العمليات المالية للمؤسسات.",
                requirements: [
                    "مبادئ المحاسبة",
                    "Excel",
                    "إعداد التقارير المالية",
                    "الدقة والتنظيم"
                ]
            },
            {
                id: "hr",
                title: "HR Specialist",
                description: "إدارة عمليات التوظيف وشؤون العاملين داخل المؤسسات.",
                requirements: [
                    "إدارة الموارد البشرية",
                    "مهارات التواصل",
                    "إجراء المقابلات",
                    "إدارة الوقت",
                    "استخدام برامج Office"
                ]
            }
        ]
    },
    {
        id: "engineering",
        name: "الهندسة",
        icon: "⚙️",
        jobs: [
            {
                id: "civil",
                title: "Civil Engineer",
                description: "تصميم وتنفيذ ومتابعة مشروعات البناء والبنية التحتية.",
                requirements: [
                    "أساسيات الهندسة المدنية",
                    "AutoCAD",
                    "قراءة المخططات الهندسية",
                    "حساب الكميات",
                    "معرفة الأكواد الهندسية"
                ]
            },
            {
                id: "mechanical",
                title: "Mechanical Engineer",
                description: "تصميم وتحليل الأنظمة والآلات والمعدات الميكانيكية.",
                requirements: [
                    "أساسيات الهندسة الميكانيكية",
                    "AutoCAD أو SolidWorks",
                    "الرياضيات والفيزياء",
                    "تحليل الأنظمة"
                ]
            }
        ]
    },
    {
        id: "health",
        name: "الطب والعلوم الصحية",
        icon: "🩺",
        jobs: [
            {
                id: "doctor",
                title: "Medical Doctor",
                description: "تشخيص الحالات المرضية وتقديم الرعاية الطبية وفق التخصص والترخيص.",
                requirements: [
                    "مؤهل طبي معتمد",
                    "التدريب الإكلينيكي",
                    "الترخيص المهني المطلوب",
                    "التواصل مع المرضى",
                    "التعلم الطبي المستمر"
                ]
            },
            {
                id: "nurse",
                title: "Nurse",
                description: "تقديم الرعاية التمريضية ومتابعة الحالة الصحية للمرضى.",
                requirements: [
                    "مؤهل تمريض معتمد",
                    "التدريب السريري",
                    "مهارات الرعاية الصحية",
                    "الترخيص المطلوب حسب البلد"
                ]
            }
        ]
    },
    {
        id: "education",
        name: "التعليم والعلوم الإنسانية",
        icon: "📚",
        jobs: [
            {
                id: "teacher",
                title: "Teacher",
                description: "تدريس المواد التعليمية وتصميم أنشطة تساعد المتعلمين على الفهم.",
                requirements: [
                    "معرفة المادة العلمية",
                    "مهارات الشرح والتواصل",
                    "إدارة الفصل",
                    "التخطيط التعليمي",
                    "المؤهل أو التأهيل المطلوب"
                ]
            },
            {
                id: "translator",
                title: "Translator",
                description: "ترجمة النصوص والمحتوى بين اللغات مع الحفاظ على المعنى.",
                requirements: [
                    "إتقان لغتين على الأقل",
                    "قواعد اللغة",
                    "مهارات الكتابة",
                    "البحث والتحقق من المصطلحات",
                    "أدوات الترجمة"
                ]
            }
        ]
    }
];
// =====================================
// CAREER WORKPLACES DATABASE
// =====================================

const careerWorkPlacesData = {

    frontend: {
        companies: ["Google", "Meta", "Amazon", "Microsoft", "Shopify"],
        remote: ["GitLab", "Automattic", "Canonical"],
        freelance: ["Upwork", "Freelancer", "Fiverr", "مستقل", "خمسات"]
    },

    backend: {
        companies: ["Amazon", "Microsoft", "Google", "Netflix", "PayPal"],
        remote: ["GitLab", "Automattic", "Canonical", "Toptal"],
        freelance: ["Upwork", "Freelancer", "Toptal", "مستقل", "خمسات"]
    },

    mobile: {
        companies: ["Google", "Apple", "Samsung", "Uber", "Careem"],
        remote: ["GitLab", "Canonical", "Automattic"],
        freelance: ["Upwork", "Freelancer", "Fiverr", "مستقل", "خمسات"]
    },

    cybersecurity: {
        companies: ["Cisco", "Palo Alto Networks", "CrowdStrike", "IBM", "Fortinet"],
        remote: ["GitLab", "Canonical", "Tenable"],
        freelance: ["Upwork", "Freelancer", "Toptal"]
    },

    graphic: {
        companies: ["Adobe", "Canva", "Nike", "Coca-Cola", "Pentagram"],
        remote: ["Canva", "Automattic", "Superside"],
        freelance: ["Behance", "99designs", "Upwork", "Fiverr", "خمسات"]
    },

    uiux: {
        companies: ["Google", "Apple", "Microsoft", "Figma", "Airbnb"],
        remote: ["GitLab", "Automattic", "Canva"],
        freelance: ["Upwork", "Fiverr", "99designs", "مستقل", "خمسات"]
    },

    motion: {
        companies: ["Adobe", "Disney", "Netflix", "Pixar", "DreamWorks"],
        remote: ["Superside", "Canva", "Automattic"],
        freelance: ["Upwork", "Fiverr", "Behance", "مستقل", "خمسات"]
    },

    marketing: {
        companies: ["Google", "Meta", "Amazon", "HubSpot", "Ogilvy"],
        remote: ["Buffer", "Automattic", "HubSpot"],
        freelance: ["Upwork", "Fiverr", "Freelancer", "مستقل", "خمسات"]
    },

    accountant: {
        companies: ["Deloitte", "PwC", "EY", "KPMG", "BDO"],
        remote: ["Deel", "Remote", "Toptal"],
        freelance: ["Upwork", "Freelancer", "مستقل", "خمسات"]
    },

    hr: {
        companies: ["Deloitte", "PwC", "Unilever", "IBM", "Amazon"],
        remote: ["Deel", "Remote", "GitLab"],
        freelance: ["Upwork", "Freelancer", "مستقل"]
    },

    civil: {
        companies: ["AECOM", "Bechtel", "Arup", "Orascom Construction", "Arab Contractors"],
        remote: ["AECOM", "Arup"],
        freelance: ["Upwork", "Freelancer", "مستقل"]
    },

    mechanical: {
        companies: ["Siemens", "Bosch", "General Electric", "Schneider Electric", "ABB"],
        remote: ["Siemens", "Toptal"],
        freelance: ["Upwork", "Freelancer", "مستقل"]
    },

    doctor: {
        companies: ["Cleveland Clinic", "Mayo Clinic", "NHS", "Dar Al Fouad", "Saudi German Health"],
        remote: ["Teladoc Health", "Vezeeta"],
        freelance: []
    },

    nurse: {
        companies: ["Cleveland Clinic", "Mayo Clinic", "NHS", "Saudi German Health", "Dar Al Fouad"],
        remote: ["Teladoc Health"],
        freelance: []
    },

    teacher: {
        companies: ["Khan Academy", "Coursera", "Udemy", "Pearson", "معارف"],
        remote: ["Preply", "Cambly", "Outschool"],
        freelance: ["Upwork", "Fiverr", "مستقل", "خمسات"]
    },

    translator: {
        companies: ["RWS", "TransPerfect", "Lionbridge", "LanguageLine Solutions"],
        remote: ["Welocalize", "RWS", "Gengo"],
        freelance: ["Upwork", "ProZ", "Fiverr", "مستقل", "خمسات"]
    }

};
// =====================================
// CAREER REQUIREMENTS DETAILS
// =====================================

const careerRequirementsData = {

    "لغة برمجة مثل JavaScript أو Python": {
        description: "تعلم لغة برمجة لبناء منطق التطبيق والتعامل مع البيانات.",
        branches: [
            {
                title: "أساسيات JavaScript",
                description: "المتغيرات، أنواع البيانات، الشروط، الحلقات، والدوال."
            },
            {
                title: "التعامل مع البيانات",
                description: "Arrays و Objects وطرق التعامل معها."
            },
            {
                title: "البرمجة غير المتزامنة",
                description: "Promises و Async/Await والتعامل مع العمليات التي تستغرق وقتًا."
            }
        ]
    },

    "Node.js أو إطار عمل مشابه": {
        description: "بيئة تشغيل JavaScript خارج المتصفح، تُستخدم لبناء تطبيقات وخوادم Backend.",
        branches: [
            {
                title: "أساسيات Node.js",
                description: "Modules و NPM و File System و Event Loop."
            },
            {
                title: "Express.js",
                description: "إنشاء الخادم والمسارات والتعامل مع طلبات HTTP."
            },
            {
                title: "Middleware",
                description: "تنفيذ وظائف بين استقبال الطلب وإرسال الاستجابة."
            },
            {
                title: "Authentication",
                description: "تسجيل الدخول والتحقق من هوية المستخدم باستخدام JWT."
            }
        ]
    },

    "قواعد البيانات و SQL": {
        description: "تخزين بيانات التطبيق وتنظيمها واسترجاعها.",
        branches: [
            {
                title: "أساسيات قواعد البيانات",
                description: "الجداول والأعمدة والصفوف والعلاقات."
            },
            {
                title: "SQL",
                description: "أوامر SELECT و INSERT و UPDATE و DELETE."
            },
            {
                title: "Database Relations",
                description: "العلاقات بين الجداول والمفاتيح الأساسية والخارجية."
            },
            {
                title: "PostgreSQL",
                description: "إنشاء قواعد البيانات وإدارتها وتنفيذ الاستعلامات."
            }
        ]
    },

    "REST APIs": {
        description: "طريقة تسمح للتطبيقات بالتواصل وتبادل البيانات من خلال HTTP.",
        branches: [
            {
                title: "HTTP Methods",
                description: "فهم GET و POST و PUT و PATCH و DELETE."
            },
            {
                title: "Routes",
                description: "تنظيم المسارات التي يستقبل من خلالها الخادم الطلبات."
            },
            {
                title: "Request & Response",
                description: "التعامل مع البيانات المرسلة والاستجابات وحالات HTTP."
            },
            {
                title: "API Testing",
                description: "اختبار واجهات API باستخدام Postman."
            }
        ]
    },

    "Git و GitHub": {
        description: "أدوات لحفظ إصدارات الكود ومشاركة المشروعات والتعاون عليها.",
        branches: [
            {
                title: "Git Basics",
                description: "فهم init و add و commit و status."
            },
            {
                title: "GitHub",
                description: "إنشاء المستودعات ورفع المشروعات."
            },
            {
                title: "Branches",
                description: "إنشاء الفروع ودمج التعديلات."
            }
        ]
    }

};
// =====================================
// DISPLAY CAREER FIELDS
// =====================================

function renderCareerFields() {
    if (!careerFields) return;

    careerFields.innerHTML = "";

    careerFieldsData.forEach(function (field) {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "career-field-card";
        card.dataset.fieldId = field.id;

        const icon = document.createElement("span");
        icon.className = "career-field-icon";
        icon.textContent = field.icon;

        const name = document.createElement("strong");
        name.textContent = field.name;

        const count = document.createElement("small");
        count.textContent = field.jobs.length + " وظائف";

        card.appendChild(icon);
        card.appendChild(name);
        card.appendChild(count);

        card.addEventListener("click", function () {
            renderCareerJobs(field);
        });

        careerFields.appendChild(card);
    });
}
// =====================================
// DISPLAY CAREER JOBS
// =====================================

function renderCareerJobs(field) {
    if (!careerJobs || !careerJobsSection) return;

    careerJobs.innerHTML = "";

    careerJobsSection.hidden = false;
    careerJobDetails.hidden = true;

    field.jobs.forEach(function (job) {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "career-job-card";
        card.dataset.jobId = job.id;

        const title = document.createElement("strong");
        title.textContent = job.title;

        const description = document.createElement("p");
        description.textContent = job.description;

        card.appendChild(title);
        card.appendChild(description);

        card.addEventListener("click", function () {
            renderCareerJobDetails(job);
        });

        careerJobs.appendChild(card);
    });

    careerJobsSection.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
// =====================================
// DISPLAY CAREER JOB DETAILS
// =====================================

function renderCareerJobDetails(job) {
    if (
        !careerJobDetails ||
        !careerJobTitle ||
        !careerJobDescription ||
        !careerJobRequirements
    ) return;

    careerJobTitle.textContent = job.title;
    careerJobDescription.textContent = job.description;

    careerJobRequirements.innerHTML = "";
    renderCareerWorkPlaces(job);

    if (careerRequirementDetails) {
        careerRequirementDetails.hidden = true;
    }

    job.requirements.forEach(function (requirement) {
        const item = document.createElement("button");

        item.type = "button";
        item.className = "career-requirement";
        item.textContent = "✦ " + requirement;

        item.addEventListener("click", function () {
            renderCareerRequirementDetails(requirement);
        });

        careerJobRequirements.appendChild(item);
    });

    careerJobDetails.hidden = false;

    careerJobDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
// =====================================
 // DISPLAY CAREER REQUIREMENT DETAILS
 // =====================================

function renderCareerRequirementDetails(requirement) {
    if (
        !careerRequirementDetails ||
        !careerRequirementTitle ||
        !careerRequirementDescription ||
        !careerRequirementBranches
    ) return;

    const details = careerRequirementsData[requirement];

    careerRequirementTitle.textContent = requirement;
    careerRequirementBranches.innerHTML = "";

    if (!details) {
        careerRequirementDescription.textContent =
            "تفاصيل هذا المتطلب سيتم إضافتها قريبًا.";

        careerRequirementDetails.hidden = false;
        return;
    }

    careerRequirementDescription.textContent = details.description;

    details.branches.forEach(function (branch, index) {
        const card = document.createElement("div");
        card.className = "career-requirement-branch";

        const title = document.createElement("h4");
        title.textContent = "✦ " + branch.title;

        const description = document.createElement("p");
        description.textContent = branch.description;

        card.appendChild(title);
        card.appendChild(description);

        careerRequirementBranches.appendChild(card);
    });

    careerRequirementDetails.hidden = false;

    careerRequirementDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
const closeAchievementsHologram = document.getElementById("closeAchievementsHologram");


const achievementCount = document.getElementById("achievementCount");
const achievementCategories = document.querySelectorAll(".achievement-category");

const achievementForm = document.getElementById("achievementForm");
const achievementFormTitle = document.getElementById("achievementFormTitle");

const achievementName = document.getElementById("achievementName");
const achievementLink = document.getElementById("achievementLink");

const saveAchievement = document.getElementById("saveAchievement");
const cancelAchievement = document.getElementById("cancelAchievement");

const achievementsList = document.getElementById("achievementsList");
const achievementsEmpty = document.getElementById("achievementsEmpty");

const ACHIEVEMENTS_STORAGE_KEY = "gesrPersonalAchievements";

let selectedAchievementCategory = "";
let editingAchievementId = null;

const projectsPrimary = document.getElementById("projectsPrimary");
const projectsSecondary = document.getElementById("projectsSecondary");

const projectsIntro = document.getElementById("projectsIntro");
const projectSuggestions = document.getElementById("projectSuggestions");
const portfolioProjects = document.getElementById("portfolioProjects");
const portfolioEmpty = document.getElementById("portfolioEmpty");
// =====================================
// PERSONAL SKILLS DATABASE
// =====================================

const skillsCatalog = {

    "تحليل البيانات": {
        duration: "4 أسابيع",
        description: "تعلمي تحويل البيانات إلى معلومات تساعدك على فهم المشكلات واتخاذ القرارات.",
        topics: [
            "أساسيات Excel والجداول",
            "تنظيف البيانات وتنظيمها",
            "أساسيات الإحصاء",
            "تحليل البيانات واستخراج النتائج",
            "إنشاء الرسوم البيانية"
        ],
        tools: "Excel وGoogle Sheets",
        task: "اختاري مجموعة بيانات عن موضوع يهمك، ونظميها وحلليها واستخرجي منها 3 نتائج.",
        source: "https://www.kaggle.com/learn"
    },

    "البحث العلمي": {
        duration: "أسبوعان",
        description: "تعلمي الوصول للمعلومات الموثوقة وتحليلها وبناء استنتاجات مبنية على الأدلة.",
        topics: [
            "تحديد سؤال البحث",
            "البحث عن المصادر العلمية",
            "تقييم موثوقية المصادر",
            "تلخيص المعلومات",
            "توثيق المراجع"
        ],
        tools: "Google Scholar وZotero",
        task: "اختاري مشكلة جامعية، واجمعي 5 مصادر موثوقة واكتبي ملخصًا لنتائج البحث.",
        source: "https://www.zotero.org/support/quick_start_guide"
    },

    "اختبار البرمجيات": {
        duration: "3 أسابيع",
        description: "تعلمي اكتشاف أخطاء البرامج والتأكد من أن المواقع والتطبيقات تعمل بصورة صحيحة.",
        topics: [
            "مفهوم اختبار البرمجيات",
            "أنواع الاختبارات",
            "كتابة Test Cases",
            "اكتشاف الأخطاء وتوثيقها",
            "اختبار واجهات المواقع"
        ],
        tools: "Browser DevTools وPostman",
        task: "اختبري موقعًا إلكترونيًا واكتبي تقريرًا يوضح 5 مشكلات أو أخطاء محتملة.",
        source: "https://www.guru99.com/software-testing.html"
    },

    "تحليل الأعمال": {
        duration: "3 أسابيع",
        description: "تعلمي فهم المشكلات واحتياجات المستخدمين وتحويلها إلى حلول واضحة.",
        topics: [
            "فهم المشكلة",
            "تحديد احتياجات المستخدمين",
            "جمع المتطلبات",
            "تحليل الحلول الممكنة",
            "كتابة متطلبات المشروع"
        ],
        tools: "Google Docs وDraw.io",
        task: "اختاري مشكلة في الجامعة، وحددي المستخدمين واحتياجاتهم واقترحي حلًا رقميًا.",
        source: "https://www.iiba.org/"
    },

    "تصميم UI/UX": {
        duration: "4 أسابيع",
        description: "تعلمي تصميم واجهات واضحة وسهلة الاستخدام، وفهم تجربة الشخص أثناء استخدام التطبيق.",
        topics: [
            "مبادئ تجربة المستخدم UX",
            "دراسة احتياجات المستخدم",
            "رسم Wireframes",
            "تنسيق الألوان والخطوط",
            "تصميم واجهات تفاعلية"
        ],
        tools: "Figma",
        task: "صممي واجهة تطبيق جامعي بسيط، بدءًا من رسم الفكرة حتى تصميم الشاشات.",
        source: "https://help.figma.com/"
    },

    "التصميم الجرافيكي": {
        duration: "3 أسابيع",
        description: "تعلمي تحويل الأفكار إلى تصميمات بصرية جذابة وواضحة.",
        topics: [
            "نظرية الألوان",
            "اختيار الخطوط",
            "التكوين والتوازن",
            "التسلسل البصري",
            "تصميم المنشورات والملصقات"
        ],
        tools: "Canva أو Adobe Illustrator",
        task: "صممي هوية بصرية بسيطة لمبادرة طلابية تشمل شعارًا وملصقًا.",
        source: "https://www.canva.com/designschool/"
    }

};
// =====================================
// CREATE PERSONAL SKILL CARDS
// =====================================

const skillsList = document.getElementById("skillsList");
// =====================================
// PERSONAL PROJECTS DATABASE
// =====================================

const projectsCatalog = {

    "تحليل البيانات": [
        {
            title: "مشروع تحليل بيانات الطلاب",
            description: "تحليل بيانات افتراضية لطلاب جامعة بهدف اكتشاف أنماط النجاح والتحديات الدراسية.",
            skills: ["تحليل البيانات", "تنظيف البيانات", "الإحصاء"],
            tools: "Excel وGoogle Sheets",
            duration: "أسبوعان",
            level: "مبتدئ",
            outcome: "ملف تحليل بيانات مع رسوم بيانية وتقرير بالنتائج."
        }
    ],

    "البحث العلمي": [
        {
            title: "مشروع الباحث الصغير",
            description: "إعداد بحث مبسط عن مشكلة حقيقية في المجتمع، وجمع معلومات موثوقة وتحليلها.",
            skills: ["البحث العلمي", "تحليل المعلومات", "توثيق المصادر"],
            tools: "Google Scholar وZotero",
            duration: "أسبوعان",
            level: "مبتدئ",
            outcome: "بحث منظم يحتوي على المصادر والنتائج والتوصيات."
        }
    ],

    "اختبار البرمجيات": [
        {
            title: "اختبار موقع إلكتروني",
            description: "اختيار موقع إلكتروني واختبار وظائفه واكتشاف المشكلات وتوثيقها.",
            skills: ["اختبار البرمجيات", "اكتشاف الأخطاء", "كتابة Test Cases"],
            tools: "Browser DevTools وPostman",
            duration: "أسبوعان",
            level: "مبتدئ",
            outcome: "تقرير اختبار احترافي يحتوي على حالات الاختبار والأخطاء المكتشفة."
        }
    ],

    "تحليل الأعمال": [
        {
            title: "حل مشكلة جامعية",
            description: "دراسة مشكلة تواجه الطلاب وتحليل احتياجاتهم واقتراح حل رقمي مناسب.",
            skills: ["تحليل الأعمال", "جمع المتطلبات", "تحليل المشكلات"],
            tools: "Google Docs وDraw.io",
            duration: "أسبوعان",
            level: "مبتدئ",
            outcome: "وثيقة متطلبات وفكرة حل رقمي مع مخطط توضيحي."
        }
    ],

    "تصميم UI/UX": [
        {
            title: "تصميم تطبيق للخدمات الجامعية",
            description: "تصميم تجربة استخدام وواجهات تطبيق يساعد الطلاب في الوصول إلى خدمات الجامعة.",
            skills: ["تصميم UI/UX", "Wireframes", "تجربة المستخدم"],
            tools: "Figma",
            duration: "3 أسابيع",
            level: "مبتدئ",
            outcome: "تصميم تفاعلي لشاشات التطبيق على Figma."
        }
    ],

    "التصميم الجرافيكي": [
        {
            title: "هوية بصرية لمبادرة طلابية",
            description: "ابتكار هوية بصرية لمبادرة تشمل شعارًا وألوانًا وخطوطًا وتصميم منشورات.",
            skills: ["التصميم الجرافيكي", "نظرية الألوان", "التكوين البصري"],
            tools: "Canva أو Adobe Illustrator",
            duration: "أسبوعان",
            level: "مبتدئ",
            outcome: "مجموعة تصميمات متناسقة تمثل الهوية البصرية للمبادرة."
        }
    ]

};
// =====================================
// PERSONAL PORTFOLIO STORAGE
// =====================================

const portfolioStorageKey = "gesrPersonalPortfolio";

function getPortfolioProjects() {
    try {
        const projects = JSON.parse(
            localStorage.getItem(portfolioStorageKey) || "[]"
        );

        return Array.isArray(projects) ? projects : [];

    } catch (error) {
        return [];
    }
}

function savePortfolioProjects(projects) {
    try {
        localStorage.setItem(
            portfolioStorageKey,
            JSON.stringify(projects)
        );

        return true;

    } catch (error) {
        alert("حصلت مشكلة أثناء حفظ المشروع. حاولي مرة تانية.");
        return false;
    }
}

// =====================================
// DISPLAY PROJECT SUGGESTIONS
// =====================================

function renderProjectSuggestions() {
    if (!projectSuggestions || !careerProfile) return;

    projectSuggestions.innerHTML = "";

    const personalSkills = careerProfile.fields || [];

    personalSkills.forEach(skillName => {
        const projects = projectsCatalog[skillName] || [];

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "skill-card";

            const header = document.createElement("button");
            header.type = "button";
            header.className = "skill-card-header";
            header.setAttribute("aria-expanded", "false");

            const heading = document.createElement("h4");
            heading.textContent = project.title;

            const arrow = document.createElement("span");
            arrow.textContent = "＋";

            header.appendChild(heading);
            header.appendChild(arrow);

            const details = document.createElement("div");
            details.className = "skill-details";

            const description = document.createElement("p");
            description.textContent = project.description;

            const level = document.createElement("p");
            level.textContent = "المستوى: " + project.level;

            const duration = document.createElement("p");
            duration.textContent = "المدة التقديرية: " + project.duration;

            const tools = document.createElement("p");
            tools.textContent = "الأدوات: " + project.tools;

            const skills = document.createElement("p");
            skills.textContent = "المهارات المستخدمة: " + project.skills.join("، ");

            const outcomeTitle = document.createElement("h5");
            outcomeTitle.textContent = "النتيجة المتوقعة";

            const outcome = document.createElement("p");
            outcome.textContent = project.outcome;

            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "panel-action";
            addButton.textContent = "＋ إضافة إلى معرض أعمالي";

            addButton.addEventListener("click", () => {
                const portfolio = getPortfolioProjects();

                const projectId = skillName + "::" + project.title;

                const alreadyAdded = portfolio.some(
                    item => item.id === projectId
                );

                if (alreadyAdded) {
                    alert("المشروع ده موجود بالفعل في معرض أعمالك.");
                    return;
                }

                const newProject = {
                    id: projectId,
                    title: project.title,
                    description: project.description,
                    skill: skillName,
                    skills: project.skills,
                    tools: project.tools,
                    duration: project.duration,
                    level: project.level,
                    outcome: project.outcome,
                    status: "قيد التنفيذ",
                    url: "",
                    image: ""
                };

                portfolio.push(newProject);

                if (savePortfolioProjects(portfolio)) {
                    renderPortfolio();
                    alert("تمت إضافة المشروع إلى معرض أعمالك ❤️");
                }
            });

            header.addEventListener("click", () => {
                const isOpen = card.classList.toggle("active");

                header.setAttribute("aria-expanded", String(isOpen));
                arrow.textContent = isOpen ? "−" : "＋";
            });

            details.appendChild(description);
            details.appendChild(level);
            details.appendChild(duration);
            details.appendChild(tools);
            details.appendChild(skills);
            details.appendChild(outcomeTitle);
            details.appendChild(outcome);
            details.appendChild(addButton);

            card.appendChild(header);
            card.appendChild(details);

            projectSuggestions.appendChild(card);
        });
    });

    if (projectSuggestions.children.length === 0) {
        const message = document.createElement("p");
        message.textContent = "هنجهز مشروعات مناسبة لبصمتك المهنية قريبًا.";
        projectSuggestions.appendChild(message);
    }
}

// =====================================
// DISPLAY PERSONAL PORTFOLIO
// =====================================

function renderPortfolio() {
    if (!portfolioProjects) return;

    portfolioProjects.innerHTML = "";

    const projects = getPortfolioProjects();

    if (portfolioEmpty) {
        portfolioEmpty.hidden = projects.length > 0;
    }

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "skill-card";

        const title = document.createElement("h4");
        title.textContent = project.title;

        const status = document.createElement("p");
        status.className = "skill-duration";
        status.textContent = "الحالة: " + project.status;

        const description = document.createElement("p");
        description.textContent = project.description;

        const skill = document.createElement("p");
        skill.textContent = "المهارة المرتبطة: " + project.skill;

        card.appendChild(title);
        card.appendChild(status);
        card.appendChild(description);
        card.appendChild(skill);

        portfolioProjects.appendChild(card);
    });
}

function renderPersonalSkills() {
    if (!skillsList || !careerProfile) return;

    skillsList.innerHTML = "";

    const personalSkills = careerProfile.fields || [];

    personalSkills.forEach(skillName => {
        const skill = skillsCatalog[skillName];

        if (!skill) return;

        const card = document.createElement("div");
        card.className = "skill-card";

        // عنوان البطاقة
        const header = document.createElement("button");
        header.type = "button";
        header.className = "skill-card-header";
        header.setAttribute("aria-expanded", "false");

        const heading = document.createElement("h4");
        heading.textContent = skillName;

        const arrow = document.createElement("span");
        arrow.textContent = "＋";

        header.appendChild(heading);
        header.appendChild(arrow);

        // محتوى البطاقة
        const details = document.createElement("div");
        details.className = "skill-details";

        // وصف المهارة
        const description = document.createElement("p");
        description.textContent = skill.description;
        details.appendChild(description);

        // المدة التقديرية
        const duration = document.createElement("p");
        duration.className = "skill-duration";
        duration.textContent = "⏱ المدة التقديرية: " + skill.duration;
        details.appendChild(duration);

        // الموضوعات التي سيتم تعلمها
        if (Array.isArray(skill.topics) && skill.topics.length > 0) {
            const topicsTitle = document.createElement("h5");
            topicsTitle.textContent = "هتتعلمي إيه؟";
            details.appendChild(topicsTitle);

            const topicsList = document.createElement("ul");
            topicsList.className = "skill-topics-list";

            skill.topics.forEach(topic => {
                const item = document.createElement("li");
                item.textContent = topic;
                topicsList.appendChild(item);
            });

            details.appendChild(topicsList);
        }

        // الأدوات المستخدمة
        if (skill.tools) {
            const tools = document.createElement("p");
            tools.className = "skill-tools";
            tools.textContent = "🛠 الأدوات: " + skill.tools;
            details.appendChild(tools);
        }

        // التطبيق العملي
        if (skill.task) {
            const taskTitle = document.createElement("h5");
            taskTitle.textContent = "تطبيق عملي";

            const task = document.createElement("p");
            task.textContent = skill.task;

            details.appendChild(taskTitle);
            details.appendChild(task);
        }

        // مصدر التعلم
        if (skill.source) {
            const source = document.createElement("a");
            source.href = skill.source;
            source.textContent = "افتح مصدر التعلم ←";
            source.target = "_blank";
            source.rel = "noopener noreferrer";

            details.appendChild(source);
        }

        // فتح وإغلاق البطاقة
        header.addEventListener("click", () => {
            const isOpen = card.classList.toggle("active");

            header.setAttribute("aria-expanded", String(isOpen));
            arrow.textContent = isOpen ? "−" : "＋";
        });

        card.appendChild(header);
        card.appendChild(details);

        skillsList.appendChild(card);
    });
}
// =====================================
// DISPLAY PERSONAL CAREER PROFILE
// =====================================

function showCareerProfile() {
    if (!careerProfile) {
        hologramIntro.textContent =
            "لسه مفيش بصمة مهنية محفوظة. ارجعي لجسر وكمّلي التحليل الأول.";
        return;
    }

    profilePrimary.textContent =
        careerProfile.mainTitle || "غير محدد";

    profileSecondary.textContent =
        careerProfile.secondaryTitle || "غير محدد";

    hologramIntro.textContent =
        "بناءً على بصمتك المهنية، دي المجالات والمهارات اللي هنساعدك تطوريها.";

    // إنشاء بطاقات المهارات
    renderPersonalSkills();
}

  const progressKey = "gesrCompassPhase1";
  const journeyKey = "gesrJourneyProgress";

  // ---------------------------------
  // LOAD COMPASS PROGRESS
  // ---------------------------------

  function readProgress() {
    try {
      const data = JSON.parse(
        localStorage.getItem(progressKey) || "{}"
      );

      return data && typeof data === "object" ? data : {};

    } catch (error) {
      return {};
    }
  }

  let saved = readProgress();

  // ---------------------------------
  // LOAD GESR JOURNEY PROGRESS
  // ---------------------------------

  function readJourneyProgress() {
    try {
      const data = JSON.parse(
        localStorage.getItem(journeyKey) || "null"
      );

      if (Array.isArray(data) && data.length === 5) {
        return data.map(value => value === true);
      }

    } catch (error) {
      console.warn("تعذر قراءة تقدم رحلة جسر.");
    }

    return [false, false, false, false, false];
  }

  // ---------------------------------
  // CONNECT STATIONS TO ISLANDS
  // ---------------------------------

  function updateUnlockedIslands() {
    const completed = readJourneyProgress();

    const unlockedByJourney = {
    identity: true,
    skills: completed[0],
    projects: completed[2],
    achievements: completed[3],
    opportunities: true,
    destination: true
};

    islands.forEach(island => {
      const wasUnlocked = island.unlocked;

      const discovered =
        Array.isArray(saved.discovered) &&
        saved.discovered.includes(island.id);

      island.unlocked =
        Boolean(unlockedByJourney[island.id]) ||
        discovered ||
        island.id === "identity";

      // تحديث شكل الجزيرة عند فتحها
      if (!wasUnlocked && island.unlocked) {
        if (window.CompassWorld) {
          window.CompassWorld.revealIsland(island.id);
        }
      }
    });
  }

  // ---------------------------------
  // UPDATE PROGRESS
  // ---------------------------------

  function updateProgress() {
    const unlockedCount = islands.filter(
      island => island.unlocked
    ).length;

    if (progress) {
      progress.textContent =
        unlockedCount + " / 6 مناطق مكتشفة";
    }
  }

  function renderPortfolio() {
    if (!portfolioProjects) return;

    portfolioProjects.innerHTML = "";

    const projects = getPortfolioProjects();

    if (portfolioEmpty) {
        portfolioEmpty.hidden = projects.length > 0;
    }

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "skill-card";

        // عنوان المشروع
        const title = document.createElement("h4");
        title.textContent = project.title;

        // حالة المشروع
        const status = document.createElement("p");
        status.className = "skill-duration";
        status.textContent = "الحالة: " + project.status;

        // وصف المشروع
        const description = document.createElement("p");
        description.textContent = project.description;

        // المهارة المرتبطة
        const skill = document.createElement("p");
        skill.textContent = "المهارة المرتبطة: " + project.skill;

        // رابط المشروع
        const linkTitle = document.createElement("h5");
        linkTitle.textContent = "رابط المشروع";

        const linkInput = document.createElement("input");
        linkInput.type = "url";
        linkInput.placeholder = "ضعي رابط المشروع هنا";
        linkInput.value = project.url || "";
        linkInput.className = "portfolio-input";

        // صورة المشروع
        const imageTitle = document.createElement("h5");
        imageTitle.textContent = "صورة من المشروع";

        const imageInput = document.createElement("input");
        imageInput.type = "file";
        imageInput.accept = "image/*";
        imageInput.className = "portfolio-input";

        // معاينة الصورة
        const imagePreview = document.createElement("img");
        imagePreview.alt = "صورة المشروع";
        imagePreview.style.width = "100%";
        imagePreview.style.maxHeight = "220px";
        imagePreview.style.objectFit = "contain";
        imagePreview.style.borderRadius = "12px";
        imagePreview.style.marginTop = "10px";

        if (project.image) {
            imagePreview.src = project.image;
        } else {
            imagePreview.hidden = true;
        }

        // زر حفظ البيانات
        const saveButton = document.createElement("button");
        saveButton.type = "button";
        saveButton.className = "panel-action";
        saveButton.textContent = "حفظ بيانات المشروع";

        saveButton.addEventListener("click", () => {
            const enteredUrl = linkInput.value.trim();

            if (enteredUrl) {
                try {
                    const parsedUrl = new URL(enteredUrl);

                    if (
                        parsedUrl.protocol !== "https:" &&
                        parsedUrl.protocol !== "http:"
                    ) {
                        alert("من فضلك أدخلي رابطًا صحيحًا.");
                        return;
                    }

                } catch (error) {
                    alert("الرابط غير صحيح. راجعيه وحاولي مرة تانية.");
                    return;
                }
            }

            const updatedProjects = getPortfolioProjects();

            const projectIndex = updatedProjects.findIndex(
                item => item.id === project.id
            );

            if (projectIndex === -1) return;

            updatedProjects[projectIndex].url = enteredUrl;

            if (savePortfolioProjects(updatedProjects)) {
                alert("تم حفظ بيانات المشروع بنجاح ❤️");
            }
        });

        // فتح رابط المشروع المحفوظ
        const openLink = document.createElement("a");
        openLink.textContent = "فتح المشروع في نافذة جديدة ←";
        openLink.target = "_blank";
        openLink.rel = "noopener noreferrer";
        openLink.hidden = !project.url;
        openLink.href = project.url || "#";

        // رفع صورة المشروع وحفظها
        imageInput.addEventListener("change", () => {
            const file = imageInput.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("من فضلك اختاري ملف صورة.");
                imageInput.value = "";
                return;
            }

            // تجنب الصور الكبيرة جدًا
            if (file.size > 1024 * 1024) {
                alert("حجم الصورة كبير. اختاري صورة أقل من 1 ميجابايت.");
                imageInput.value = "";
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {
                const updatedProjects = getPortfolioProjects();

                const projectIndex = updatedProjects.findIndex(
                    item => item.id === project.id
                );

                if (projectIndex === -1) return;

                updatedProjects[projectIndex].image = reader.result;

                if (savePortfolioProjects(updatedProjects)) {
                    imagePreview.src = reader.result;
                    imagePreview.hidden = false;
                    alert("تم حفظ صورة المشروع ❤️");
                }
            };

            reader.onerror = () => {
                alert("حصلت مشكلة أثناء قراءة الصورة.");
            };

            reader.readAsDataURL(file);
        });

        // إكمال المشروع بعد إضافة رابط أو صورة
        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.className = "panel-action";
        completeButton.textContent = "✓ تحديد المشروع كمكتمل";

        completeButton.addEventListener("click", () => {
            const updatedProjects = getPortfolioProjects();

            const projectIndex = updatedProjects.findIndex(
                item => item.id === project.id
            );

            if (projectIndex === -1) return;

            const currentProject = updatedProjects[projectIndex];

            if (!currentProject.url && !currentProject.image) {
                alert("أضيفي رابط المشروع أو صورة حقيقية منه أولًا.");
                return;
            }

            currentProject.status = "مكتمل";

            if (savePortfolioProjects(updatedProjects)) {
                renderPortfolio();
                alert("مبروك! تم تحديث المشروع إلى مكتمل 🎉");
            }
        });

        // ترتيب عناصر البطاقة
        card.appendChild(title);
        card.appendChild(status);
        card.appendChild(description);
        card.appendChild(skill);
        card.appendChild(linkTitle);
        card.appendChild(linkInput);
        card.appendChild(openLink);
        card.appendChild(imageTitle);
        card.appendChild(imageInput);
        card.appendChild(imagePreview);
        card.appendChild(saveButton);
        card.appendChild(completeButton);

        portfolioProjects.appendChild(card);
    });
}
  // ---------------------------------
  // INITIALIZE ISLANDS
  // ---------------------------------

  updateUnlockedIslands();
  updateProgress();
  // =====================================
// GESR - OPPORTUNITY GATE ROBOT
// نافذة ترحيب بوابة الفرص
// =====================================

function showOpportunityWelcome() {

    // منع تكرار النافذة
    if (document.getElementById("opportunityWelcome")) {
        return;
    }

    const overlay = document.createElement("div");
    overlay.id = "opportunityWelcome";
    overlay.className = "opportunity-welcome-overlay";

    overlay.innerHTML = `
        <div class="opportunity-welcome-card">

            <button
                type="button"
                class="opportunity-welcome-close"
                aria-label="إغلاق">
                ×
            </button>

            <div class="opportunity-robot">
                🤖
            </div>

            <div class="opportunity-welcome-tag">
                GESR OPPORTUNITY GATE
            </div>

            <h2>أهلًا بك في بوابة الفرص!</h2>

            <p>
                أنا روبوت جسر، وجاي أساعدك تكتشف فرصك المهنية!
                <br><br>
                الشركات والمنصات والوظائف المناسبة لمجالك
                مستنياك في جزيرة
                <strong>وجهتك المستقبلية</strong>.
                <br><br>
                انطلق واكتشف المكان المناسب لطموحك!
            </p>

            <button
                type="button"
                class="opportunity-destination-btn">
                اكتشف وجهتك المستقبلية 🚀
            </button>

        </div>
    `;

    document.body.appendChild(overlay);

    // إغلاق النافذة
    const closeButton = overlay.querySelector(
        ".opportunity-welcome-close"
    );

    closeButton.addEventListener("click", () => {
        overlay.remove();
    });

    // الانتقال إلى وجهتك المستقبلية
    const destinationButton = overlay.querySelector(
        ".opportunity-destination-btn"
    );

    destinationButton.addEventListener("click", () => {
        overlay.remove();

        if (window.CompassWorld) {
            window.CompassWorld.travelTo("destination");
        }

        const destinationIsland = islands.find(
            item => item.id === "destination"
        );

        if (destinationIsland) {
            openIsland("destination");
        }

        if (destinationHologram) {
            destinationHologram.hidden = false;
            renderCareerFields();
        }
    });

}

  // ---------------------------------
  // OPEN ISLAND PANEL
  // ---------------------------------

  function openIsland(id) {
    const island = islands.find(
      item => item.id === id
    );

    if (!island || !panel) return;

    selected = island;

    kicker.textContent = island.english;
    title.textContent = island.name;
    description.textContent = island.description;

    status.textContent = island.unlocked
      ? "متاحة للاستكشاف"
      : "لم تُكتشف بعد";

    action.disabled = !island.unlocked;

    action.textContent = island.unlocked
      ? "استكشف الجزيرة ←"
      : "ستُفتح مع تقدمك";

    panel.classList.add("visible");

    guide.textContent = island.unlocked

      ? island.message
      : "لسه الجزيرة دي مستنياكي. كمّلي خطواتك علشان تكتشفيها.";
      if (island.id === "opportunities" && island.unlocked) {
    showOpportunityWelcome();
}

    if (island.unlocked && window.CompassWorld) {
      window.CompassWorld.travelTo(id);
    }
  }

  // ---------------------------------
  // CONNECT THREE.JS
  // ---------------------------------

  if (window.CompassWorld) {
    window.CompassWorld.onIslandClick(openIsland);
  }

  if (loading) {
    loading.style.display = "none";
  }

  // ---------------------------------
  // EXPLORE BUTTON
  // ---------------------------------

  if (action) {
    action.addEventListener("click", () => {
        if (!selected || !selected.unlocked) return;

        guide.textContent = selected.message;

        if (window.CompassWorld) {
            window.CompassWorld.travelTo(selected.id);
        }

        // إغلاق جميع الهولوجرامات أولًا
        skillsHologram.hidden = true;
        projectsHologram.hidden = true;
        achievementsHologram.hidden = true;
        destinationHologram.hidden = true;

        // جزيرة المهارات
        if (selected.id === "skills") {
            showCareerProfile();
            skillsHologram.hidden = false;
        }

        // جزيرة المشروعات
        else if (selected.id === "projects") {
            if (careerProfile) {
                projectsPrimary.textContent =
                    careerProfile.mainTitle || "غير محدد";

                projectsSecondary.textContent =
                    careerProfile.secondaryTitle || "غير محدد";

                projectsIntro.textContent =
                    "دي مشروعات مقترحة بناءً على بصمتك المهنية والمهارات المناسبة ليك.";

                renderProjectSuggestions();
                renderPortfolio();

            } else {
                projectsIntro.textContent =
                    "لسه مفيش بصمة مهنية محفوظة. ارجعي لجسر وكمّلي التحليل الأول.";
            }

            projectsHologram.hidden = false;
        }

        // جزيرة الإنجازات
        else if (selected.id === "achievements") {
            renderAchievements();
            achievementsHologram.hidden = false;
        }

        // جزيرة وجهتك المستقبلية
        else if (selected.id === "destination") {
    destinationHologram.hidden = false;
    renderCareerFields();
}
    });
}

  // ---------------------------------
  // CLOSE PROJECTS HOLOGRAM
  // ---------------------------------
// إغلاق هولوجرام الإنجازات
if (closeAchievementsHologram) {
    closeAchievementsHologram.addEventListener("click", () => {
        achievementsHologram.hidden = true;
    });
}
// إغلاق هولوجرام وجهتك المستقبلية
if (closeDestinationHologram) {
    closeDestinationHologram.addEventListener("click", () => {
        destinationHologram.hidden = true;
    });
}

  // ---------------------------------
  // CLOSE PANEL
  // ---------------------------------

  if (closeButton) {
    closeButton.addEventListener("click", () => {
      panel.classList.remove("visible");

      if (window.CompassWorld) {
        window.CompassWorld.returnToMap();
      }
    });
  }
  // إغلاق الهولوجرام
if (closeHologram) {
    closeHologram.addEventListener("click", () => {
        skillsHologram.hidden = true;
    });
}

  // ---------------------------------
  // LISTEN TO GESR PROGRESS
  // ---------------------------------

  window.addEventListener("storage", event => {
    if (
      event.key === journeyKey ||
      event.key === progressKey
    ) {
      refreshProgress();
    }
  });

  // ---------------------------------
  // SHOW START ISLAND
  // ---------------------------------

  const start = islands.find(
    item => item.id === "identity"
  );

  if (start) {
    selected = start;

    kicker.textContent = start.english;
    title.textContent = start.name;
    description.textContent = start.description;
    status.textContent = "مفتوحة للاستكشاف";

    action.disabled = false;

    panel.classList.add("visible");
  }
  // =====================================
// ACHIEVEMENTS STORAGE
// =====================================

function getAchievements() {
    try {
        const saved = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        return [];
    }
}

function saveAchievements(data) {
    localStorage.setItem(
        ACHIEVEMENTS_STORAGE_KEY,
        JSON.stringify(data)
    );
}

// =====================================
// DISPLAY ACHIEVEMENTS
// =====================================

function renderAchievements() {
    const achievements = getAchievements();

    achievementsList.innerHTML = "";

    achievementCount.textContent = achievements.length;
    achievementsEmpty.hidden = achievements.length > 0;

    achievements.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "achievement-card";

        const name = document.createElement("h4");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.categoryName;

        const link = document.createElement("a");
        link.textContent = "فتح الإنجاز";
        link.href = item.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "تعديل";
        editButton.dataset.editAchievement = item.id;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "حذف";
        deleteButton.dataset.deleteAchievement = item.id;

        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(link);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        achievementsList.appendChild(card);
    });
}
// =====================================
// ACHIEVEMENTS BUTTONS
// =====================================

const achievementCategoryNames = {
    courses: "كورساتي",
    projects: "مشروعاتي",
    certificates: "شهاداتي",
    training: "تدريباتي",
    professional: "ملفاتي المهنية"
};

// فتح نموذج إضافة إنجاز
achievementCategories.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedAchievementCategory =
            button.dataset.achievementCategory;

        editingAchievementId = null;

        achievementFormTitle.textContent = "إضافة إنجاز جديد";
        achievementName.value = "";
        achievementLink.value = "";

        achievementForm.hidden = false;
        achievementName.focus();
    });
});

// إلغاء الإضافة أو التعديل
cancelAchievement.addEventListener("click", function () {
    achievementForm.hidden = true;
    editingAchievementId = null;
});

// حفظ الإنجاز
saveAchievement.addEventListener("click", function () {
    const name = achievementName.value.trim();
    const link = achievementLink.value.trim();

    if (!name || !link) {
        alert("من فضلك اكتبي اسم الإنجاز والرابط.");
        return;
    }

    try {
        const validLink = new URL(link);

        if (
            validLink.protocol !== "https:" &&
            validLink.protocol !== "http:"
        ) {
            throw new Error("Invalid link");
        }
    } catch (error) {
        alert("من فضلك اكتبي رابطًا صحيحًا يبدأ بـ https:// أو http://");
        return;
    }

    const achievements = getAchievements();

    if (editingAchievementId !== null) {
        const item = achievements.find(function (achievement) {
            return achievement.id === editingAchievementId;
        });

        if (item) {
            item.name = name;
            item.link = link;
            item.category = selectedAchievementCategory;
            item.categoryName =
                achievementCategoryNames[selectedAchievementCategory];
        }
    } else {
        achievements.push({
            id: Date.now().toString(),
            name: name,
            link: link,
            category: selectedAchievementCategory,
            categoryName:
                achievementCategoryNames[selectedAchievementCategory]
        });
    }

    saveAchievements(achievements);
    renderAchievements();

    achievementForm.hidden = true;
    editingAchievementId = null;
});

// تعديل أو حذف إنجاز
achievementsList.addEventListener("click", function (event) {
    const editButton = event.target.closest("[data-edit-achievement]");
    const deleteButton = event.target.closest("[data-delete-achievement]");

    const achievements = getAchievements();

    if (editButton) {
        const id = editButton.dataset.editAchievement;

        const item = achievements.find(function (achievement) {
            return achievement.id === id;
        });

        if (!item) return;

        editingAchievementId = id;
        selectedAchievementCategory = item.category;

        achievementName.value = item.name;
        achievementLink.value = item.link;

        achievementFormTitle.textContent = "تعديل الإنجاز";
        achievementForm.hidden = false;
        achievementName.focus();
    }

    if (deleteButton) {
        const id = deleteButton.dataset.deleteAchievement;

        const confirmed = confirm("هل أنتِ متأكدة من حذف هذا الإنجاز؟");

        if (!confirmed) return;

        const updatedAchievements = achievements.filter(
            function (item) {
                return item.id !== id;
            }
        );

        saveAchievements(updatedAchievements);
        renderAchievements();
    }
    
});
// =====================================
// DISPLAY CAREER WORKPLACES MAP
// =====================================

// =====================================
// DISPLAY CAREER WORKPLACES MAP
// =====================================

function renderCareerWorkPlaces(job) {

    if (!careerWorkPlaces || !job) return;

    careerWorkPlaces.innerHTML = "";

    const places = careerWorkPlacesData[job.id];

    if (!places) return;

    const categories = [
        {
            title: "🏢 الشركات",
            items: places.companies || []
        },
        {
            title: "🌐 شركات العمل عن بُعد",
            items: places.remote || []
        },
        {
            title: "💻 منصات العمل الحر",
            items: places.freelance || []
        }
    ];

    categories.forEach(function (category) {

        if (!category.items.length) return;

        const group = document.createElement("div");
        group.className = "career-workplace-group";

        const title = document.createElement("h4");
        title.textContent = category.title;

        const list = document.createElement("div");
        list.className = "career-workplace-list";

        category.items.forEach(function (name) {

            const website = careerWorkPlaceLinks[name];

            const item = document.createElement(
                website ? "a" : "span"
            );

            item.className = "career-workplace-item";
            item.textContent = name;

            if (website) {
                item.href = website;
                item.target = "_blank";
                item.rel = "noopener noreferrer";
            }

            list.appendChild(item);
        });

        group.appendChild(title);
        group.appendChild(list);

        careerWorkPlaces.appendChild(group);
    });
}


})();
