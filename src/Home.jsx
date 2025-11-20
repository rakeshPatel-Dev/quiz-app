import React, { useState } from "react";
import { questions } from "./data/questionsData";
import toast from "react-hot-toast";
import Header from "./Header";

const Home = () => {
    const totalQuestions = questions.length;

    // quiz state
    const [currentQues, setCurrentQues] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState(null); // chosen option for current question
    const [submitted, setSubmitted] = useState(false); // true after pressing Submit for current question
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);
    const [finished, setFinished] = useState(false);

    const currentQuestion = questions[currentQues];
    const { q: questionText, options, answer: correctAnswer, hint } = currentQuestion;

    // Derived progress percent (1-based so first question shows > 0%)
    const progressPercent = Math.round(((currentQues + 1) / totalQuestions) * 100);

    const handleSelect = (idx) => {
        if (submitted) return; // don't allow changes after submit
        setSelectedIndex(idx);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submitted) return;

        if (selectedIndex === null) {
            alert("Please select an option before submitting.");
            return;
        }

        setSubmitted(true);

        // scoring
        if (selectedIndex === correctAnswer) {
            setScore((s) => s + 10);
            setCorrectCount((c) => c + 1);
            toast.success("Correct Answer!");
        } else {
            setWrongCount((w) => w + 1);
            setScore((s) => s - 5);
            toast.error("Wrong Answer!");
        }

        // ⏳ Auto move to next question after 1.5s
        setTimeout(() => {
            if (currentQues + 1 >= totalQuestions) {
                setFinished(true);
                return;
            }

            setCurrentQues((c) => c + 1);
            setSelectedIndex(null);
            setSubmitted(false);
        }, 1500);
    };

    const handleRestart = () => {
        setCurrentQues(0);
        setSelectedIndex(null);
        setSubmitted(false);
        setScore(0);
        setCorrectCount(0);
        setWrongCount(0);
        setFinished(false);
    };

    // display score (already uses score state directly)
    const displayScore = score;

    if (finished) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
                <div className="max-w-xl w-full bg-white p-8 rounded-xl shadow-lg border">
                    <h2 className="text-2xl font-bold mb-4">Quiz Finished</h2>

                    <div className="space-y-3 mb-6">
                        <p>Your score: <span className="font-semibold">{displayScore}</span></p>
                        <p>Correct: <span className="font-semibold">{correctCount} / {totalQuestions}</span></p>
                        <p>Wrong: <span className="font-semibold">{wrongCount}</span></p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={handleRestart}
                            className="px-4 py-2 rounded bg-blue-500 text-white font-medium"
                        >
                            Restart
                        </button>

                        <button
                            onClick={() => { /* keep for convenience: navigate away or do nothing */ }}
                            className="px-4 py-2 rounded border"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <main className=" flex-1 px-4 not-odd: overflow-hidden h-screen bg-slate-50">
                <Header />
                <div className=" py-8 mx-auto max-w-3xl flex flex-col gap-4">

                    {/* Stats */}
                    <div className="flex flex-wrap gap-3 text-sm">
                        <div className={` ${displayScore >= 0 ? "bg-green-200" : "bg-red-300"} flex min-w-[120px] flex-1 flex-col gap-1 rounded-lg p-3 shadow border border-slate-200`}>
                            <p className="text-slate-600 font-medium">Score</p>
                            <p className="text-slate-900 text-xl font-bold">{displayScore}</p>
                        </div>

                        <div className="flex min-w-[120px] flex-1 flex-col gap-1 rounded-lg p-3 shadow bg-white border border-slate-200">
                            <p className="text-slate-600 font-medium">Question</p>
                            <p className="text-slate-900 text-xl font-bold">{`${currentQues + 1} of ${totalQuestions}`}</p>
                        </div>

                        <div className="flex min-w-[120px] flex-1 flex-col gap-1 rounded-lg p-3 shadow bg-red-200 border border-slate-200">
                            <p className="text-slate-600 font-medium">Incorrect</p>
                            <p className="text-slate-900 text-xl font-bold">{wrongCount}</p>
                        </div>
                    </div>

                    {/* Progress */}
                    <div className="flex flex-col gap-2 rounded-lg shadow bg-white p-3 border border-slate-200">
                        <div className="flex justify-between items-center text-sm">
                            <p className="text-slate-900 font-medium">Quiz Progress</p>
                            <p className="text-slate-600">{progressPercent}%</p>
                        </div>

                        <div className="rounded-full bg-slate-200 h-1.5 w-full overflow-hidden">
                            <div
                                className="h-1.5 bg-blue-500 transition-all duration-300"
                                style={{ width: `${((currentQues + 1) / totalQuestions) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Question Card */}
                    <div className="flex flex-col gap-4 rounded-lg bg-white border shadow border-slate-200 p-4 sm:p-6">
                        <div className="flex flex-col gap-1">
                            <p className="text-blue-500 text-xs font-semibold">{`${currentQues + 1} of ${totalQuestions}`}</p>
                            <h3 className="text-slate-900 text-lg font-bold">{questionText}</h3>
                            <p className="text-slate-600 text-sm">Select one option and click Submit.</p>
                            {hint && <p className="text-xs text-slate-500 italic mt-1">Hint: {hint}</p>}
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                            <div className="flex flex-col gap-2">
                                {options.map((opt, idx) => {
                                    const isCorrectOpt = submitted && idx === correctAnswer;
                                    const isWrongSelected = submitted && idx === selectedIndex && selectedIndex !== correctAnswer;
                                    const baseClasses = "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-2";
                                    const stateClasses = submitted
                                        ? isCorrectOpt
                                            ? "bg-green-100 border-green-400"
                                            : isWrongSelected
                                                ? "bg-red-100 border-red-400"
                                                : "bg-white"
                                        : "hover:bg-slate-50";

                                    return (
                                        <label
                                            key={`${currentQues}-${idx}`}
                                            className={`${baseClasses} ${stateClasses}`}
                                            onClick={() => handleSelect(idx)}
                                        >
                                            <input
                                                type="radio"
                                                name={`quiz-question-${currentQues}`}
                                                checked={selectedIndex === idx}
                                                onChange={() => handleSelect(idx)}
                                                className="h-4 w-4 form-radio text-blue-500"
                                                disabled={submitted}
                                            />
                                            <div className="flex grow flex-col">
                                                <p className="text-slate-800 text-sm font-medium">{opt}</p>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>

                            <div className="border-t border-slate-200 pt-3 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={submitted}
                                    className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-500 text-white px-3 py-1.5 h-8 disabled:opacity-50"
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </>

    );

};

export default Home;
