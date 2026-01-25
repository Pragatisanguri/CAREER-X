# CAREER-X | Placement Tracker

CAREER-X is a comprehensive placement tracking dashboard designed to help students manage their job applications efficiently. It allows users to track opportunities, check their eligibility automatically, and monitor their application status in real-time.

## 🚀 Features

- **Profile Management**: Set your Branch and CGPA to automatically calculate eligibility.
- **Opportunity Tacker**: Add and manage job listings with details like Company Name, Role, CGPA Cutoff, and Deadline.
- **Smart Eligibility Check**: Automatically highlights whether you are eligible for a job based on your profile.
- **Interactive Dashboard**: View real-time statistics (Total Applications, Eligible Jobs, Applied, In Progress).
- **Advanced Filtering**: Search companies and filter jobs by Status (e.g., Applied, Selected) or Eligibility.
- **Dark Mode**: Built-in dark/light mode toggle for comfortable viewing.
- **Local Storage**: All data is saved locally on your browser, so you don't lose progress on refresh.

## 🛠️ Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Modern styling with Flexbox/Grid, Glassmorphism effects, and responsive design.
- **JavaScript (ES6+)**: Core logic for state management, DOM manipulation, and local storage handling.
- **Ionicons**: For beautiful icons.
- **Google Fonts**: Typography (Inter font family).

## 📂 Project Structure

```
CAREER-X/
├── index.html       # Main application structure
├── style.css        # All visual styles and themes
├── app.js           # Main application controller (Logic)
├── ui.js            # UI rendering and DOM updates
├── storage.js       # LocalStorage management
└── eligibility.js   # Logic for checking student eligibility
```

## ⚡ How to Run

Since this is a static web application, you don't need any complex backend or build tools.

1.  **Clone or Download** this repository.
2.  Open the `index.html` file in any modern web browser (Chrome, Edge, Firefox).
3.  **Done!** Start adding opportunities and tracking your career.

## 📝 Usage Guide

1.  **Update Profile**: On the left sidebar, enter your **Branch** and **Current CGPA**. Click "Update Profile".
2.  **Add Job**: Use the "Add New" form to input details about a new placement drive.
3.  **Track Status**: Use the status dropdown on job cards to change status (e.g., from "To Apply" to "Applied").
4.  **Delete**: Click the trash icon to remove an expired or incorrect entry.

## 🔮 Future Improvements

- [ ] detailed analytics and charts.
- [ ] Export data to CSV/PDF.
- [ ] Reminders for upcoming deadlines.

---

Made with ❤️ for Career Success.
