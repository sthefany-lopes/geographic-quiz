export type ApiResult = {
    type: "multiple";
    difficulty: "easy" | "hard" | "medium";
    category: string;
    question: string;
    correct_answer: string;
    incorrect_answers: [ string, string, string ];
};