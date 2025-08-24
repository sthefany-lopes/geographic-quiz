import { Question } from "@/types/Question";
import { useState } from "react";

type Props = {
  question: Question;
  questionIndex: number;
  onSelectAnswer: (selectedAnswerIndex: number) => void;
};

export function QuizQuestion({ question, questionIndex, onSelectAnswer }: Props) {
    const [ selectedAnswerIndex, setSelectedAnswerIndex ] = useState<number | null>(null);

    function handleAnswerSelect(index: number) {
        if (selectedAnswerIndex === null) {
            setSelectedAnswerIndex(index);

            setTimeout(() => {
                onSelectAnswer(index);
                setSelectedAnswerIndex(null);
            }, 1200);
        }
    }

    return (
        <div className="max-h-[400px] overflow-y-auto overflow-x-hidden px-5">
            <div className="text-3xl font-bold mb-5">
                {questionIndex + 1}. {question.question}
            </div>
            <div>
                {question.options.map((option, index) => (
                    <div
                        key={index}
                        className={`
                            border px-3 py-2 rounded-md text-lg not-last:mb-4 cursor-pointer bg-gray-200 border-gray-300 transition-all 
                            ${selectedAnswerIndex !== null ?
                                "cursor-auto" : "hover:border-gray-400 hover:scale-102"
                            } 
                            ${(selectedAnswerIndex !== null && selectedAnswerIndex === question.answerIndex && selectedAnswerIndex === index) ?             
                                "bg-green-200 border-green-300" : ""
                            } 
                            ${(selectedAnswerIndex !== null && selectedAnswerIndex !== question.answerIndex && selectedAnswerIndex === index) ?
                                "bg-red-200 border-red-300" : ""
                            }
                        `}
                        onClick={() => handleAnswerSelect(index)}
                    >
                        {option}
                    </div>
                ))}
            </div>
        </div>
    );
}