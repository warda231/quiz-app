import './App.css';
import Question from './Component/Question';
import { useContext } from 'react'; // Removed unused useState
import questions from './data/questions';
import Results from './Component/Results';
import { QuizContext } from './Context/QuizContext';
import { QuizProvider } from './Context/QuizContext';

const Questions = questions;

// Main App component that uses the context
function AppContent() {
  const { 
    isFinished, 
    currentQuestion, 
    handleNext, 
    isNextDisabled, 
    onRestart, 
    calculatescore // Make sure this matches the function name in context
  } = useContext(QuizContext);

  return isFinished === false ? (
    <div>
      <Question 
        questionData={currentQuestion} 
        handleNext={handleNext} 
        isNextDisabled={isNextDisabled}
      />
    </div>
  ) : (
    <div>
      <Results 
        score={calculatescore()} // Call the function to get the score
        totalQuestions={Questions.length} 
        onRestart={onRestart}
      />
    </div>
  );
}

// Wrap the main app with the provider
function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}

export default App;