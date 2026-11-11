export const TOOL_METADATA = {
  title: 'Timestamp Converter',
  description: 'Convert Unix timestamps to human-readable dates and vice versa instantly. Supports seconds, milliseconds, timezone offsets, and relative time calculation.',
  slug: 'timestamp-converter',
  category: 'developer-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'A Unix timestamp (also called epoch time or POSIX time) is the number of seconds that have passed since 00:00:00 UTC on 1 January 1970, not counting leap seconds. Databases, log files, APIs, JWT tokens, and cookies all store time this way because a single number is compact, easy to sort, and independent of time zones. The Timestamp Converter turns those numbers into readable dates and turns dates back into timestamps.',
  'What the converter shows:',
  'Paste a timestamp and you get the date in your local time zone, in UTC, in ISO 8601 format (2026-11-04T09:32:00.000Z), and as a relative time such as "3 hours ago" or "in 2 days". A live clock at the top shows the current Unix time, ready to copy. You can also pick a date and time to get the matching timestamp in seconds and milliseconds.',
  'Seconds or milliseconds?',
  'The most common timestamp mistake is mixing up units. Unix tools, PHP, Python\'s time.time(), and most databases use seconds, which is currently a 10-digit number. JavaScript\'s Date.now(), Java\'s System.currentTimeMillis(), and many JSON APIs use milliseconds, a 13-digit number. If a date comes out in January 1970, a seconds value was probably read as milliseconds; if it lands tens of thousands of years in the future, a milliseconds value was read as seconds. The auto-detect option treats numbers with 12 or more digits as milliseconds and shorter numbers as seconds.',
  'Time zones and UTC:',
  'A timestamp has no time zone; it marks a single moment worldwide. The time zone only matters when the moment is displayed. That is why storing timestamps (or ISO 8601 strings ending in Z) in UTC and converting to local time only for display is the standard practice for servers and databases.',
  'The year 2038 problem:',
  'Systems that store Unix time as a signed 32-bit integer can only count up to 2,147,483,647, which is 03:14:07 UTC on 19 January 2038. After that the value overflows and wraps to a negative number, representing December 1901. Modern operating systems and languages use 64-bit time, but old embedded devices and legacy database columns may still be affected.',
];

export const TOOL_FAQS = [
  {
    question: 'What is a Unix timestamp?',
    answer: 'The number of seconds elapsed since 1 January 1970 00:00:00 UTC (the Unix epoch). For example, 1700000000 is 14 November 2023 22:13:20 UTC.',
  },
  {
    question: 'How do I know if a timestamp is in seconds or milliseconds?',
    answer: 'Count the digits. Current timestamps in seconds have 10 digits; in milliseconds they have 13. The auto-detect option treats 12 or more digits as milliseconds.',
  },
  {
    question: 'How do I get the current timestamp in code?',
    answer: 'JavaScript: Math.floor(Date.now() / 1000). Python: int(time.time()). PHP: time(). Bash: date +%s. SQL (PostgreSQL): EXTRACT(EPOCH FROM NOW()).',
  },
  {
    question: 'Do Unix timestamps have a time zone?',
    answer: 'No. A timestamp identifies one instant for the whole world. The time zone is applied only when formatting it as a calendar date.',
  },
  {
    question: 'What is the year 2038 problem?',
    answer: 'Signed 32-bit integers overflow at 2,147,483,647 seconds, which is 19 January 2038 03:14:07 UTC. Systems still using 32-bit time will wrap to 1901. 64-bit timestamps do not have this problem for billions of years.',
  },
  {
    question: 'Does Unix time include leap seconds?',
    answer: 'No. Unix time assumes every day is exactly 86,400 seconds, so leap seconds are not counted. This keeps calculations simple but means Unix time is not a count of every physical second.',
  },
];
