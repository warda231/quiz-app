import React from "react";
import { createContext,useContext,useState } from "react";
import questions from "../data/questions";
export const QuizContext=createContext();

export const QuizProvider=({children})=>{
    const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleNext=()=>{
    if(currentIndex<questions.length -1)
    {
        setCurrentIndex(currentIndex + 1);
    }else{
        setIsFinished(true);
    }
  };

  const handlePrevious=()=>{
    if(currentIndex>0)
    {
        setCurrentIndex(currentIndex - 1);
    }
  };

  const handleOptionSelect=(index,option)=>{
setSelectedOptions(
    prev=>({
        ...prev,
        [index]:option,
    })
);
  };

  const onRestart = () => {
    setCurrentIndex(0);
    setIsFinished(false);
    setSelectedOptions({});
  };

  const calculatescore=()=>{
    let score=0;
    Object.keys(selectedOptions).forEach(index=>{
        const userAnswer=selectedOptions[index];
        const correctanswerindex=questions[index].correct;
        const correctAnswer=questions[index].options[correctanswerindex];

        if(userAnswer===correctAnswer){
            score +=1;
        }
    });
return score;
  }

  const value={
    currentIndex,
    isFinished,
    selectedOptions,
    handleNext,
    handlePrevious,
    handleOptionSelect,
    onRestart,
    totalQuestions:questions.length,
    currentQuestion:questions[currentIndex],
    isNextDisabled: selectedOptions[currentIndex] === undefined,
    calculatescore,


  };

  return (
    <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
  );
}