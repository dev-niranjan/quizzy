# Quizzy 🎯

A modern, brutalist-style quiz game built with React, Vite, and TailwindCSS. Challenge yourself with questions from various categories powered by the Open Trivia Database API.

![React](https://img.shields.io/badge/React-18+-blue?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5+-purple?style=flat-square)

## ✨ Features

- 🎨 **Bold Neubrutalism Design** - Thick borders, offset shadows, vibrant colors
- 🌙 **Dark Mode by Default** - Easy on the eyes, always
- 📚 **25+ Quiz Categories** - From General Knowledge to Science & Computers
- 🎯 **10 Questions Per Quiz** - Perfect length for a quick challenge
- 📊 **Real-time Score Tracking** - Watch your score update as you play
- 🏆 **Persistent Highscore** - Your best score saves across sessions
- ♿ **Fully Accessible** - Keyboard navigation, ARIA labels, screen reader support
- 📱 **Responsive Design** - Works beautifully on desktop and mobile
- 🚀 **Fast & Lightweight** - Built with Vite for instant loading

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/quizzy.git
cd quizzy

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to start playing!

### Build for Production

```bash
npm run build
npm run preview
```

## 🎮 How to Play

1. **Pick Your Battle** - Choose from 25+ quiz categories
2. **Answer Questions** - 10 multiple-choice questions per quiz
3. **Track Your Score** - See your score update in real-time
4. **Beat Your Record** - Your highscore persists across sessions
5. **Play Again** - Start a new quiz anytime!

### Keyboard Controls

- **Tab** - Navigate between answer options
- **Enter** or **Space** - Select an answer
- **Tab** + **Enter** - Navigate and select

## 🏗️ Tech Stack

- **Framework:** React 18+ with TypeScript
- **Build Tool:** Vite 5+
- **Styling:** TailwindCSS with custom Neubrutalism theme
- **Icons:** Lucide React
- **API:** Open Trivia Database
- **State Management:** React Hooks (useState, useEffect)
- **Storage:** Browser LocalStorage

## 📁 Project Structure

```
quizzy/
├── src/
│   ├── components/        # React components
│   │   ├── App.tsx       # Main app with routing
│   │   ├── Category.tsx  # Category selection
│   │   ├── QuestionCard.tsx  # Question display
│   │   ├── Scoreboard.tsx    # Score & results
│   │   ├── Loader.tsx        # Loading state
│   │   └── ErrorBoundary.tsx # Error handling
│   ├── hooks/            # Custom React hooks
│   │   └── useQuiz.ts    # Quiz state management
│   ├── services/         # External services
│   │   └── api.ts        # Open Trivia DB API
│   ├── utils/            # Utility functions
│   │   ├── helpers.ts    # HTML decode, shuffle
│   │   └── localStorage.ts  # Highscore persistence
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── index.css         # Global styles + Neubrutalism
│   └── main.tsx          # App entry point
├── public/               # Static assets
├── specs/                # Feature specifications
└── package.json
```

## 🎨 Design System

### Neubrutalism Theme

Quizzy uses a **Neubrutalism** design pattern characterized by:

- **Bold Borders:** 3-6px solid black borders everywhere
- **Offset Shadows:** Box shadows that translate without blur
- **Vibrant Colors:** Red, Cyan, Yellow, Mint for answer options
- **Flat Design:** No gradients, pure solid colors
- **High Contrast:** Black text on bright backgrounds
- **Geometric Shapes:** Square corners, no border radius

### Color Palette

- **Primary:** Bright Green (`#00FF88`)
- **Secondary:** Purple (`#C77DFF`)
- **Accent:** Hot Pink (`#FF006E`)
- **Destructive:** Red (`#FF1744`)
- **Background:** Dark Gray (`#141414`)
- **Foreground:** White (`#FAFAFA`)

## ♿ Accessibility

Quizzy is built with accessibility in mind:

- ✅ **WCAG 2.1 AA Compliant**
- ✅ **Keyboard Navigation** - Full app navigation without mouse
- ✅ **Screen Reader Support** - ARIA labels and semantic HTML
- ✅ **Focus Indicators** - Clear visual focus states
- ✅ **High Contrast** - Readable text at all sizes
- ✅ **Responsive Text** - Scales appropriately

## 📊 Features Breakdown

### Core Features (Implemented)

- ✅ Category selection with card-based UI
- ✅ 10 random questions per quiz
- ✅ One question at a time with 4 options
- ✅ Real-time score tracking
- ✅ Correct/incorrect answer highlighting
- ✅ Final results with percentage
- ✅ Play Again functionality
- ✅ Persistent highscore (localStorage)
- ✅ Loading states
- ✅ Error handling with retry
- ✅ Keyboard navigation
- ✅ ARIA labels & semantic HTML
- ✅ Responsive design

### Future Enhancements

- ⏱️ Per-question timer
- 🌞 Light/Dark theme toggle
- 🎵 Sound effects
- 📈 Statistics & history
- 🎨 More themes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Quiz questions powered by [Open Trivia Database](https://opentdb.com/)
- Icons from [Lucide](https://lucide.dev/)
- Font: [Onest](https://fonts.google.com/specimen/Onest) by Google Fonts

## 📧 Contact

Created by [@NiranjanPatil07](https://github.com/niranjanpatil07)

---

**Made with ❤️ and ⚡ by the Quizzy team**
