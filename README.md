# CSD 2nd Year Timetable Builder

A web-based interactive timetable generator for CSD (Computer Science and Design) 2nd Year students at IIIT Hyderabad for Spring 2026.

## 🎯 Features

- **Interactive Course Selection**: Browse and select from compulsory courses, theory/foundations electives, and systems/applications electives
- **Real-time Timetable View**: See your schedule update instantly as you select courses
- **Conflict Detection**: Automatically detects and highlights time slot conflicts
- **Half Semester Filter**: Toggle between All, H1 (first half), and H2 (second half) views
- **Dark/Light Theme**: Switch between themes for comfortable viewing
- **Export Options**:
  - Export as text summary
  - Download timetable as an image
- **Credit Tracking**: View total credits and course count in the summary section

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required!

### Running the Application

1. **Download/Clone** the project files:
   - `index.html`
   - `script.js`
   - `styles.css`

2. **Open** `index.html` in your web browser by:
   - Double-clicking the file, or
   - Right-click → Open with → Your browser

That's it! The application runs entirely in your browser.

## 📖 How to Use

### Selecting Courses

1. **Compulsory Courses**: Click on the "Compulsory Courses" header to select all required courses at once, or click individual courses to toggle them.

2. **Theory/Foundations Electives**: Choose at least 1 course from this category. Note that each course has a limit of 90 seats.

3. **Systems/Applications Electives**: Choose at least 1 course from this category. Some courses have limited seats (shown in the course details).

### Understanding the Timetable

- **Days**: Monday through Saturday with their corresponding day codes (A, B, C)
- **Time Slots**: 6 slots per day from 8:30 AM to 6:40 PM
- **Color Coding**: Different course types are color-coded for easy identification
- **Conflicts**: Overlapping courses are highlighted so you can resolve scheduling conflicts

### Filtering by Half Semester

Use the toggle switch above the timetable to filter courses:
- **All**: Shows all courses
- **H1**: Shows only first-half semester courses
- **H2**: Shows only second-half semester courses

### Exporting Your Timetable

1. **Export Text**: Click the "Export Text" button to copy a text summary of your selected courses
2. **Download Image**: Click the "Download Image" button to save your timetable as a PNG image

### Additional Actions

- **Clear All**: Removes all selected courses and resets the timetable
- **Theme Toggle**: Click the 🌙/☀️ button in the top-right to switch between dark and light modes

## 📋 Course Categories

| Category | Description | Requirements |
|----------|-------------|--------------|
| Compulsory | Required core courses | Must take all |
| Theory/Foundations | Theoretical CS electives | Pick at least 1 |
| Systems/Applications | Applied CS electives | Pick at least 1 |

## 🕐 Time Slots

| Slot | Time |
|------|------|
| 1 | 8:30 AM - 9:55 AM |
| 2 | 10:05 AM - 11:30 AM |
| 3 | 11:40 AM - 1:05 PM |
| 4 | 2:00 PM - 3:25 PM |
| 5 | 3:35 PM - 5:00 PM |
| 6 | 5:10 PM - 6:40 PM |

## 📅 Day Codes

| Day | Code |
|-----|------|
| Monday | A |
| Tuesday | B |
| Wednesday | C |
| Thursday | A |
| Friday | B |
| Saturday | C |

## 🛠️ Technical Details

- **Pure HTML/CSS/JavaScript**: No frameworks or build tools required
- **Responsive Design**: Works on desktop and tablet screens
- **Local Storage**: Your selections are preserved in your browser
- **Offline Capable**: Works without an internet connection after initial load

## 📝 Notes

- Course data is based on `Lecture_timetable_S26-V1.pdf`
- CSD is assigned to:
  - Section B for Human Sciences (UG2 CSE/D)
  - Section A for Science II (UG2 CSE/D)
- Some electives have seat limits—check the course details before finalizing your selection

## 📄 License

This project is for educational use by IIIT Hyderabad students.

---

*Built for CSD 2nd Year students • Spring 2026*
