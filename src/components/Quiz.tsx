"use client"

import { ApiResponse } from "@/types/ApiResponse";
import { Question } from "@/types/Question";
import { shuffleArray } from "@/utils/shuffleArray";
import { useEffect, useState } from "react";
import { QuizQuestion } from "./QuizQuestion";
import { QuizResult } from "./QuizResult";
import LoadingSpinner from "./LoadingSpinner";
import he from "he";

type Props = {
    title: string;
    quizIconSrc: string;
    apiAmount?: number;
    apiCategory: number;
}

export function Quiz({ title, quizIconSrc, apiAmount = 10, apiCategory }: Props) {
    const safeApiAmount = Math.min(Math.max(apiAmount, 1), 50);
    const apiURL = `https://opentdb.com/api.php?amount=${safeApiAmount}&category=${apiCategory}&type=multiple`;

    const [questions, setQuestions] = useState<Question[]>([]);

    const [ isLoading, setIsLoading ] = useState<boolean>(true);
    const [ hasError, setHasError ] = useState(false);

    useEffect(() => {
        async function getQuestions() {
            try {
                const response = await fetch(apiURL);

                if (!response.ok)
                    throw new Error(`Request failed with status ${response.status}`);
                
                const data: ApiResponse = await response.json();

                if (data.response_code !== 0 || !data.results || data.results.length === 0) {
                    throw new Error("API returned no valid questions.");
                }

                setQuestions(data.results.map(result => {
                    const options = shuffleArray([ ...result.incorrect_answers, result.correct_answer ]) as [string, string, string, string];
                    const answerIndex = options.indexOf(result.correct_answer);

                    return {
                        question: he.decode(result.question),
                        options,
                        answerIndex,
                    };
                }));
            }
            catch (error) {
                const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
                console.error(`Error fetching quiz questions: ${errorMessage}.`);
                setHasError(true);
            }
            finally {
                setIsLoading(false);
            }
        }

        getQuestions();
    }, []);

    const [ selectedAnswers, setSelectedAnswers ] = useState<number[]>([]);
    const [ currentQuestionIndex, setCurrentQuestionIndex ] = useState<number>(0);
    const [ isQuizCompleted, setIsQuizCompleted ] = useState<boolean>(false);

    function goToNextQuestion() {
        if (questions[currentQuestionIndex + 1])
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        else
            setIsQuizCompleted(true);
    }

    function handleAnswerSelection(selectedAnswerIndex: number) {
        setSelectedAnswers([...selectedAnswers, selectedAnswerIndex]);
        goToNextQuestion();
    }

    function restartQuiz() {
        setSelectedAnswers([]);
        setCurrentQuestionIndex(0);
        setIsQuizCompleted(false);
    }

    return (
        <div className="w-full h-screen flex justify-center items-center bg-blue-800"> 
            <div className="w-full max-w-xl mx-3 rounded-md bg-white text-gray-900 shadow shadow-gray-900">
                <div className="flex items-center p-5 border-b border-gray-300">
                    <img src={quizIconSrc} alt="Quiz icon" className="w-7 h-auto mr-3" />
                    <div className="font-bold text-2xl">
                        {title}
                    </div>
                </div>
                {(isLoading && !hasError) && 
                    <div className="p-5 h-70 flex justify-center items-center">
                        <LoadingSpinner />
                    </div>
                }
                {(!isLoading && !hasError) &&
                    <>
                        <div className="p-5">
                            {!isQuizCompleted && 
                                    <QuizQuestion 
                                        question={questions[currentQuestionIndex]}
                                        questionIndex={currentQuestionIndex}
                                        onSelectAnswer={handleAnswerSelection} 
                                    />
                            }
                            {isQuizCompleted && 
                                    <QuizResult 
                                        questions={questions} 
                                        answers={selectedAnswers} 
                                    />
                            }
                            </div>
                            <div className="p-5 text-center border-t border-gray-300">
                            {!isQuizCompleted &&
                                `Question ${currentQuestionIndex + 1} of ${questions.length}`
                            }
                            {isQuizCompleted &&
                                <button 
                                    className="px-3 py-2 rounded-2xl bg-blue-900 text-white font-bold hover:bg-blue-950 cursor-pointer transition-colors"
                                    onClick={restartQuiz}>
                                    Restart
                                </button>
                            }
                        </div>
                    </>
                }
                {hasError &&
                    <div className="p-5 h-70 flex justify-center items-center">
                        <div className="font-bold text-center text-xl flex flex-col items-center">
                            <img src="/assets/images/warning.png" alt="Warning icon" className="w-12 h-auto mb-2" />
                            Unable to load the quiz.<br />
                            Please try again later.
                        </div>
                    </div>
                }
            </div>
        </div>
    );
}