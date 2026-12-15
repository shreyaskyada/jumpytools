export const AVAILABLE_TIMEZONES = [
  { value: 'UTC', label: 'Coordinated Universal Time (UTC/GMT)' },
  { value: 'America/New_York', label: 'New York (EST/EDT - UTC-5/-4)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT - UTC-8/-7)' },
  { value: 'America/Chicago', label: 'Chicago (CST/CDT - UTC-6/-5)' },
  { value: 'America/Denver', label: 'Denver (MST/MDT - UTC-7/-6)' },
  { value: 'America/Phoenix', label: 'Phoenix (MST - UTC-7)' },
  { value: 'America/Toronto', label: 'Toronto (EST/EDT - UTC-5/-4)' },
  { value: 'America/Sao_Paulo', label: 'São Paulo (BRT - UTC-3)' },
  { value: 'Europe/London', label: 'London (GMT/BST - UTC+0/+1)' },
  { value: 'Europe/Paris', label: 'Paris (CET/CEST - UTC+1/+2)' },
  { value: 'Europe/Berlin', label: 'Berlin (CET/CEST - UTC+1/+2)' },
  { value: 'Europe/Moscow', label: 'Moscow (MSK - UTC+3)' },
  { value: 'Asia/Kolkata', label: 'India (IST - UTC+5:30)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST - UTC+9)' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT - UTC+8)' },
  { value: 'Asia/Hong_Kong', label: 'Hong Kong (HKT - UTC+8)' },
  { value: 'Asia/Seoul', label: 'Seoul (KST - UTC+9)' },
  { value: 'Asia/Dubai', label: 'Dubai (GST - UTC+4)' },
  { value: 'Asia/Shanghai', label: 'Shanghai (CST - UTC+8)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST/AEDT - UTC+10/+11)' },
  { value: 'Australia/Perth', label: 'Perth (AWST - UTC+8)' },
  { value: 'Pacific/Auckland', label: 'Auckland (NZST/NZDT - UTC+12/+13)' },
  { value: 'Africa/Johannesburg', label: 'Johannesburg (SAST - UTC+2)' },
  { value: 'Africa/Cairo', label: 'Cairo (EET - UTC+2)' },
];

export const TOOL_METADATA = {
  title: 'Time Zone Converter',
  description: 'Convert dates and times across multiple world time zones, calculate timezone offsets, and plan meetings with overlap detection.',
  slug: 'timezone-converter',
  category: 'developer-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Time Zone Converter shows the same moment in several cities side by side, so you can schedule calls, plan travel, or check whether a colleague is still awake without doing offset arithmetic in your head. Add the cities you work with, pin your home zone, drag the time slider or click an hour to move every clock together, and each hour is colour-coded as working time, personal time, or sleeping time.',
  'Planning meetings across time zones:',
  'The Smart Meeting Overlap Planner looks at every hour of the day across all the cities you added and scores it: hours that fall inside normal working time (9 AM to 5 PM) everywhere score highest, while hours that land in anyone\'s night (10 PM to 6 AM) are heavily penalized. The best windows are labelled as the best overlap and the acceptable ones as a fair overlap. Once you pick a time, you can copy a ready-made schedule listing the time in each city, or open it directly as an event in Google Calendar or Outlook.',
  'Daylight saving time:',
  'Daylight saving time (DST) is the biggest source of scheduling mistakes. The US and Canada change their clocks on the second Sunday of March and the first Sunday of November, while the UK and EU change on the last Sundays of March and October, so for a few weeks each year the gap between New York and London is four hours instead of five. Most of Asia, including India, China, and Japan, does not observe DST at all, and southern-hemisphere countries such as Australia and New Zealand shift in the opposite direction. This converter uses your browser\'s time zone database (the IANA tz database via the Intl API), so offsets are calculated correctly for the specific date you select rather than for today.',
  'Half-hour and unusual offsets:',
  'Not every time zone is a whole number of hours from UTC. India is UTC+5:30, Nepal UTC+5:45, and parts of Australia UTC+9:30 or UTC+10:30. Always compare against the actual zone instead of assuming a round number.',
  'Writing times clearly:',
  'When sending a meeting time to a distributed team, include the time zone abbreviation or UTC offset ("15:00 UTC" or "10:00 EST / 20:30 IST"), avoid ambiguous terms like "tomorrow morning", and prefer a calendar invite, which converts automatically to every attendee\'s local time.',
];

export const TOOL_FAQS = [
  {
    question: 'Does the converter handle daylight saving time?',
    answer: 'Yes. It uses the browser\'s IANA time zone database, which contains historical and future DST rules, and calculates offsets for the date you select.',
  },
  {
    question: 'How does the meeting planner choose the best time?',
    answer: 'Each hour is scored for every city: working hours (9 AM–5 PM) score highest, personal hours score lower, and night hours (10 PM–6 AM) are penalized. Hours with the highest combined score are shown as the best overlap.',
  },
  {
    question: 'What do the colours mean?',
    answer: 'Green marks working hours, amber marks personal hours outside work, and indigo marks night and sleeping hours.',
  },
  {
    question: 'Why is the New York–London difference sometimes 4 hours?',
    answer: 'The US and Europe change their clocks on different dates. For a few weeks in March and in October/November, the usual five-hour difference becomes four hours.',
  },
  {
    question: 'Is UTC the same as GMT?',
    answer: 'For everyday scheduling, yes; both are UTC+0. Technically UTC is an atomic time standard, while GMT is a time zone used by the UK in winter. The UK switches to BST (UTC+1) in summer, but UTC never changes.',
  },
  {
    question: 'Can I add the meeting to my calendar?',
    answer: 'Yes. After choosing a time, use the share options to copy a formatted schedule or create a one-hour event in Google Calendar or Outlook.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Click Add Time Zone and search for a city or zone name. Add every location involved.",
    "Pin your own zone as Primary Home so the others are shown relative to it.",
    "Drag the time slider, or click any hour cell, to see the same moment in every zone at once.",
    "Use the Smart Meeting Overlap Planner to find hours inside everyone's working day, then share the meeting or add it to Google or Outlook Calendar."
  ],
  "examples": [
    {
      "title": "A 9:00 call from New York",
      "input": "Primary: America/New_York, 9:00 on a weekday in December · Add Europe/London and Asia/Kolkata",
      "output": "New York 09:00 · London 14:00 · Kolkata 19:30",
      "explanation": "India uses a half-hour offset (UTC+5:30) and has no daylight saving time, so the gap to New York changes by an hour when the US changes its clocks."
    },
    {
      "title": "Find a time for San Francisco and Berlin",
      "input": "America/Los_Angeles + Europe/Berlin, working hours 9am-5pm",
      "output": "No shared 9-to-5 hours: 09:00 in San Francisco is already 18:00 in Berlin",
      "explanation": "With a nine-hour difference in winter, someone has to start early or stay late. 08:00 in San Francisco (17:00 in Berlin) is the usual compromise."
    }
  ],
  "pitfalls": [
    {
      "problem": "A recurring meeting moves by an hour in March or October",
      "fix": "The US and Europe change their clocks on different dates, so for a few weeks each year the gap between them is an hour different. Re-check meetings around those dates."
    },
    {
      "problem": "Using a fixed offset like UTC-5 instead of a city",
      "fix": "Offsets do not follow daylight saving time. Choose the IANA zone (America/New_York) so the converter applies the correct rules for any date."
    },
    {
      "problem": "A time that does not exist",
      "fix": "When clocks spring forward, times such as 02:30 are skipped. Schedule recurring jobs outside the 01:00-03:00 window in zones with daylight saving time."
    }
  ]
};
