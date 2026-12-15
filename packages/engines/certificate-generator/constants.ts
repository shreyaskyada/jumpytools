export const certificateCategories: Record<string, string[]> = {
  Education: [
    'Achievement Certificate',
    'Academic Excellence Certificate',
    'Merit Certificate',
    'Excellence in Subject Certificate',
    'Perfect Attendance Certificate',
    'Outstanding Performance Certificate',
    'Student of the Month Certificate',
    'Most Improved Student Certificate',
    'Best Project Certificate',
    'Best Presentation Certificate',
    'Reading Achievement Certificate',
    'Writing Achievement Certificate',
    'Mathematics Excellence Certificate',
    'Science Excellence Certificate',
    'Computer Excellence Certificate',
    'Language Proficiency Certificate',
  ],
  Competition: [
    'First Prize Certificate',
    'Second Prize Certificate',
    'Third Prize Certificate',
    'Winner Certificate',
    'Runner-up Certificate',
    'Participation Certificate',
    'Quiz Competition Certificate',
    'Debate Competition Certificate',
    'Essay Writing Certificate',
    'Drawing Competition Certificate',
    'Science Fair Certificate',
    'Hackathon Certificate',
    'Coding Competition Certificate',
    'Chess Competition Certificate',
    'Sports Competition Certificate',
  ],
  'School & College': [
    'Course Completion Certificate',
    'Training Completion Certificate',
    'Workshop Participation Certificate',
    'Seminar Participation Certificate',
    'Internship Completion Certificate',
    'Volunteer Certificate',
    'Leadership Certificate',
    'Club Membership Certificate',
    'Student Ambassador Certificate',
  ],
  Corporate: [
    'Employee of the Month',
    'Employee Recognition Certificate',
    'Appreciation Certificate',
    'Outstanding Performance Certificate',
    'Years of Service Certificate',
    'Training Completion Certificate',
    'Team Excellence Award',
    'Leadership Award',
    'Innovation Award',
  ],
  Appreciation: [
    'Certificate of Appreciation',
    'Certificate of Recognition',
    'Thank You Certificate',
    'Volunteer Appreciation Certificate',
    'Mentor Appreciation Certificate',
    'Teacher Appreciation Certificate',
    'Guest Speaker Appreciation Certificate',
    'Sponsor Appreciation Certificate',
  ],
  Events: [
    'Event Participation Certificate',
    'Organizing Committee Certificate',
    'Speaker Certificate',
    'Judge Certificate',
    'Volunteer Certificate',
    'Cultural Event Certificate',
    'Music Competition Certificate',
    'Dance Competition Certificate',
  ],
  Sports: [
    'Champion Certificate',
    'Participation Certificate',
    'Best Player Award',
    'MVP Certificate',
    'Fair Play Award',
    'Sportsmanship Award',
    'Coach Appreciation Certificate',
  ],
  'Online Learning': [
    'Online Course Completion',
    'Bootcamp Completion',
    'Webinar Attendance',
    'Certification of Skills',
    'Learning Achievement',
  ],
};

export const TOOL_METADATA = {
  title: 'Certificate Generator',
  description: 'Design and generate custom certificates of achievement instantly. Download as high-quality PNG or PDF.',
  slug: 'certificate-generator',
  category: 'design-color',
};

export const TOOL_FAQS = [
  {
    question: 'How do I download the certificate?',
    answer: 'Use the PNG button to save it as an image, which is ideal for sharing on social media, email, or messaging apps. Use the PDF option to open a print view; choose "Save as PDF" as the printer to get a landscape PDF that prints cleanly.',
  },
  {
    question: 'What paper size should I print on?',
    answer: 'The certificate is landscape, so set your printer to landscape on A4 (common outside North America) or US Letter. Turn on "fit to page" or "scale to fit" to avoid edges being cut off.',
  },
  {
    question: 'Can I make certificates for many people at once?',
    answer: 'Currently the tool creates one certificate at a time. Enter the first recipient, download, then change the name and download again. Keeping the other fields the same makes this quick for a class or team.',
  },
  {
    question: 'Which template should I choose?',
    answer: 'Classic suits formal academic and long-service awards, Modern suits workshops, hackathons, and online courses, and Elegant works well for appreciation and event certificates. All three use the same information, so you can switch templates to compare without retyping.',
  },
  {
    question: 'Can I use these certificates as official qualifications?',
    answer: 'No. They are for recognizing participation and achievement in your own class, club, company, or event. Creating a certificate that pretends to come from a real school, university, or accreditation body is fraud in most countries.',
  },
  {
    question: 'What should I write in the achievement line?',
    answer: 'Be specific about what the person did and when. "For outstanding performance in the 2026 inter-school debate final" means far more to the recipient than "for excellence".',
  },
];

export const TOOL_ABOUT = [
  'The Certificate Generator creates printable certificates for classrooms, workshops, competitions, volunteer programs, and workplace recognition. You type the recipient\'s name, the organization, the achievement, the date, and the name of the person issuing it, choose one of three layouts (Classic, Modern, or Elegant), and the certificate is drawn in your browser. When it looks right, download it as a PNG image or open the print view to save it as a landscape PDF.',
  'Choosing a certificate type:',
  'The tool includes ready-made titles grouped by situation: Education (achievement, merit, perfect attendance, subject excellence), Competition (first, second, and third prize, participation, hackathon and coding contests), School & College (course, internship, and workshop completion), Corporate (employee of the month, years of service, team awards), Appreciation (thank-you certificates for mentors, speakers, sponsors, and volunteers), Events, Sports, and Online Learning. Picking a title fills in the wording so you only have to change the details.',
  'Writing good certificate text:',
  'A certificate is read once at the moment it is handed over and then kept for years, so the wording should be specific. Instead of "for good work", name what the person did: "for leading the Grade 8 science fair project on water filtration" or "for completing 120 hours of volunteer service in 2026". Use the recipient\'s full name exactly as they write it, and write the date in full (12 March 2026) so there is no confusion between day-first and month-first formats.',
  'Printing tips:',
  'For the sharpest result, use the PDF route and print on A4 or US Letter in landscape orientation with "fit to page" turned on. Thicker paper (around 200–250 gsm card) makes a certificate feel official. If you are printing many certificates, generate one, check the spelling of every field, and only then repeat the process for each recipient.',
  'Important: these are recognition certificates for your own events and organizations. They are not official qualifications and should never be used to imitate a certificate issued by a school, university, government body, or certification authority.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Under Design & Details, choose a Template and a Category and Type to pre-fill a suitable title.",
    "Enter the Recipient Name, Reason / Achievement Details, Organization Name and Date.",
    "Upload an Organization Logo and add a signature by drawing it or typing it.",
    "Check the Live Preview, then click Download PNG, Download PDF or Print Certificate."
  ],
  "examples": [
    {
      "title": "A course completion certificate",
      "input": "Category: Education · Recipient: Jane Doe · Reason: Advanced Web Development Program · Organization: Global Tech University",
      "output": "A landscape certificate with the title, name, achievement, organization, date and signature",
      "explanation": "Choose PDF to email or print it, and PNG to share it on social media or LinkedIn."
    },
    {
      "title": "Employee of the month",
      "input": "Category: Corporate · Type: Employee of the Month · Logo uploaded · Signature drawn",
      "output": "A branded certificate ready to print on A4 or Letter paper",
      "explanation": "Uploading the logo and a real signature makes the certificate look official without design software."
    }
  ],
  "pitfalls": [
    {
      "problem": "A long name or title wraps awkwardly",
      "fix": "Check the Live Preview with the longest name you will use, and shorten the achievement text if a line wraps badly."
    },
    {
      "problem": "The logo looks blurry when printed",
      "fix": "Upload a high-resolution logo, ideally a PNG with a transparent background at least 500 pixels wide."
    },
    {
      "problem": "Recipients ask whether the certificate is verifiable",
      "fix": "A generated certificate is a document, not a credential. For accredited qualifications, issue it through your institution's official system."
    }
  ]
};
