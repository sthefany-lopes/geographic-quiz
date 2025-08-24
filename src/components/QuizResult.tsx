import { Question } from "../types/Question";

type Props = {
    questions: Question[];
    answers: number[];
}

export function QuizResult({ questions, answers }: Props) {
    function getAccuracyPercent() {
        const correctAnswers = questions.reduce((count, question, index) => {
            return count + (question.answerIndex === answers[index] ? 1 : 0);
        }, 0);

        return (correctAnswers / questions.length) * 100.0;
    }

    return (
        <div className="max-h-[400px] overflow-y-auto">
            <div className="font-bold text-blue-900 text-center mb-3">
                <span className="text-6xl">{getAccuracyPercent()}</span>
                <span className="text-2xl">%</span>
            </div>
            {questions.map((question, index) => (
                <div key={index} className="not-last:mb-3">
                    <div className="font-bold">{index + 1}. {question.question}</div>
                    <div className="space-y-2">
                        {answers[index] === question.answerIndex ? (
                            <div className="p-4 rounded-lg shadow-md transition-colors duration-300">
                                <span className="mr-1">Your answer is correct: </span>
                                <span className="px-2 py-1 rounded bg-green-200/50 text-green-800">
                                    {question.options[answers[index]]}
                                </span>
                            </div>
                        ) : (
                            <>
                            <div className="p-4 rounded-lg shadow-md transition-colors duration-300">
                                <span className="mr-1">Your answer: </span>
                                <span className="px-2 py-1 rounded bg-red-200/50 text-red-800">
                                {question.options[answers[index]]}
                                </span>
                            </div>
                            <div className="p-4 rounded-lg shadow-md transition-colors duration-300">
                                <span className="mr-1">Correct answer: </span>
                                <span className="px-2 py-1 rounded bg-green-200/50 text-green-800">
                                {question.options[question.answerIndex]}
                                </span>
                            </div>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}