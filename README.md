# Quiz Master - Dynamic Quiz Game

A beautiful, interactive quiz game built with React, TypeScript, and Tailwind CSS. Test your knowledge across various topics with customizable settings, timed questions, and instant feedback!

## 🎮 Features

- **Customizable Quiz Settings**: Choose number of questions (5, 10, 15, 20) and time per question (10s, 15s, 30s, 60s)
- **Dynamic Question Loading**: Questions loaded from JSON file (easily expandable to API)
- **Timed Challenges**: Each question has a countdown timer with visual indicators
- **Instant Feedback**: Immediate visual feedback for correct/incorrect answers
- **Score Tracking**: Real-time score calculation with detailed performance stats
- **Beautiful Animations**: Smooth transitions, confetti effects, and interactive UI
- **Fully Responsive**: Optimized for mobile, tablet, and desktop screens
- **Multiple Categories**: Questions span Geography, Science, Art, History, Mathematics, and Literature

## 🚀 How to Play

1. **Configure Your Quiz**: 
   - Select how many questions you want (5, 10, 15, or 20)
   - Choose your preferred time per question (10s, 15s, 30s, or 60s)
2. **Start the Game**: Click "Start Quiz" to begin
3. **Answer Questions**: Select your answer from the multiple-choice options
4. **Beat the Clock**: Answer before the timer runs out
5. **Get Feedback**: Instantly see if your answer was correct or incorrect
6. **View Your Score**: After completing all questions, see your total score and accuracy percentage
7. **Play Again**: Try different settings and improve your score!

## 🎯 Scoring System

- ✅ **Correct Answer**: +1 point
- ❌ **Incorrect Answer**: 0 points (no penalties)
- ⏰ **Time Up**: 0 points (automatically moves to next question)
- 📊 **Final Results**: See total correct answers, accuracy percentage, and total questions
- 🎉 **Celebrate**: Confetti animation for 80%+ accuracy!

## 🎨 Design Highlights

- **Purple-to-Blue Gradient**: Modern, energetic color scheme
- **Customizable Settings UI**: Intuitive buttons to select quiz parameters
- **Real-time Timer**: Visual countdown with color-coded warnings (amber at 30%, red at 10%)
- **Animated Feedback**: Shake effect for wrong answers, checkmarks for correct ones
- **Confetti Celebration**: Special effects for excellent performance (80%+ accuracy)
- **Progress Tracking**: Always know which question you're on
- **Category Badges**: See the topic of each question
- **Fully Responsive**: Adaptive layout, spacing, and font sizes for all devices

## 🛠️ Technical Features

### Built With
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code for better development experience
- **Tailwind CSS**: Utility-first styling with custom design system
- **shadcn/ui**: Beautiful, accessible component library
- **Lucide Icons**: Clean, consistent iconography
- **Sonner**: Elegant toast notifications

### Design System
- Semantic color tokens (HSL-based)
- Custom gradients and shadows
- Smooth animations and transitions
- Responsive breakpoints
- Dark mode support (inherited from theme)

### Error Handling
- ✅ Graceful handling of missing questions
- ✅ Toast notifications for all important events
- ✅ Fallback states for loading and errors
- ✅ Type-safe question data validation

## 📁 Project Structure

```
src/
├── components/
│   ├── QuizCard.tsx       # Main quiz question display
│   ├── QuizOption.tsx     # Individual answer option (responsive)
│   ├── ScoreScreen.tsx    # Final results with performance stats
│   ├── Timer.tsx          # Countdown timer component
│   └── ui/                # shadcn components
├── data/
│   └── questions.json     # Quiz questions database
├── types/
│   └── quiz.ts           # TypeScript interfaces
├── pages/
│   └── Index.tsx         # Main game logic with settings
└── index.css             # Design system and global styles
```

## 🎯 Adding Your Own Questions

Edit `src/data/questions.json` to add more questions:

```json
{
  "id": 11,
  "question": "Your question here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 2,
  "category": "Your Category",
  "timeLimit": 15
}
```

**Note**: `correctAnswer` is 0-indexed (0 = first option, 1 = second, etc.)

## 🌐 Connecting to an API

To load questions from an API instead of the JSON file:

1. Replace the `loadQuestions` function in `src/pages/Index.tsx`
2. Use `fetch` or a library like `axios` to get questions
3. Ensure the API returns data matching the `Question` interface in `src/types/quiz.ts`

Example:
```typescript
const loadQuestions = async () => {
  try {
    const response = await fetch('https://your-api.com/questions');
    const data = await response.json();
    setQuestions(data);
  } catch (error) {
    toast.error("Failed to load questions");
  }
};
```

## 🎮 Optional Features Included

- ✅ Customizable quiz settings (questions & time)
- ✅ Timer for each question with visual warnings
- ⚡ Instant feedback animations
- 🎨 Fully responsive, beautiful UI
- 🏆 Score tracking with detailed statistics
- 🎉 Confetti celebration for high scores

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd quiz-master
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:8080`

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎨 Customization

### Colors
Edit `src/index.css` to customize the color scheme. All colors use HSL format and semantic tokens.

### Animations
Modify animations in `tailwind.config.ts` under the `keyframes` and `animation` sections.

### Question Categories
Add new categories by including them in your questions and updating the UI as needed.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
