"use client";

import { useState, useRef, JSX, useMemo } from "react";

import { RandomNumberArrayGenerator } from "@/lib/helpers";
import ScreenCard from "@/components/sessionCard";
import Dropdown from "@/components/dropdown";
import Card from "@/components/card";
import SpeakButton from "@/components/speakButton";
import { pickIndicesByReview, recordResults, wordKey } from "@/lib/progress";
import SummaryCard from "@/components/summaryCard";

import { Category, Vocabulary } from "@/types/vocabulary";

type ScrambleProps = {
    categories: Category[];
    entries: Vocabulary[];
};

type ResultsType = {
    question: string;
    answer: string;
    userAnswer: string;
}

const scrambledEntry = ( entry: string ): string => {
    const scrambledWord = (word: string) => {
        let newWord: string[] = [];
        const splitWord = word.split('');
        const indexes = RandomNumberArrayGenerator(0, word.length - 1, word.length);

        for (let i = 0; i < indexes.length; i++) {
            newWord = [...newWord, splitWord[indexes[i]]];
        }

        return newWord.join("");
    };

    const isCompoundWord = entry.includes(" ");

    if (isCompoundWord) {
        const word = entry.split(" ");
        let newWord: string[] = [];
        for (let i = 0; i < word.length; i++) {
            newWord = [...newWord, scrambledWord(word[i])];
        }

        return newWord.join(" ");
    }

    return scrambledWord(entry);
};

const Scramble = ({ categories, entries }: ScrambleProps) => {
    const [showSession, setShowSession] = useState<boolean>(true);
    const [category, setCategory] = useState<number>(0);
    const [numberQuestions, setNumberQuestions] = useState<number>(0);
    const [currentQuestion, setCurrentQuestion] = useState<number>(0);
    const [questionSet, setQuestionSet] = useState<Vocabulary[]>([]);
    const [showAnswer, setShowAnswer] = useState<boolean>(false);
    const [answerText, setAnswerText] = useState<JSX.Element | string>("");
    const [showResults, setShowResults] = useState<boolean>(false);
    const [results, setResults] = useState<ResultsType[]>([]);
    const [numberCorrect, setNumberCorrect] = useState<number>(0);
    const [revealHint, setRevealHint] = useState<boolean>(false);

    const answerRef = useRef<HTMLInputElement>(null);

    let questions: string[] = [];

    const handleCategoryChange = (newCategory: number) => {
        setCategory(newCategory);
    };

    const handleSessionButtonClick = (
        e?: React.MouseEvent<HTMLButtonElement>
    ) => {
        const activeButton = e?.currentTarget;
        setNumberQuestions(Number(activeButton?.name ?? 0));
    };

    const handlePracticeClick = () => {
        if (numberQuestions > 0) {
            const pool =
                category === 0
                    ? entries
                    : entries.filter((entry) => entry.categoryId === category);

            const indexes = pickIndicesByReview(pool, numberQuestions);

            setQuestionSet(indexes.map((i: number) => pool[i]));
            setCurrentQuestion(0);
            setShowSession(false);
        }
    };

    const handleExitSessionClick = () => {
        setShowSession(true);
        setQuestionSet([]);
        setCurrentQuestion(0);
        setShowAnswer(false);
        setShowResults(false);
        setAnswerText("");
    };

    const handleCheckAnswerClick = () => {
        const answer = answerRef.current?.value ?? "";

        const isCorrect = answer.trim().toLowerCase() === current.wordText.toLowerCase();
        recordResults({ [wordKey(current.wordId)]: isCorrect });

        if (isCorrect) setNumberCorrect(prev => prev + 1);

        const answerText = isCorrect ? (
            <div
                className="flex flex-col justify-center border-l-[3px] border-l-[#026440] bg-[#d2f8d2] h-20 text-[1rem] font-bold px-2 mt-6 mb-4"
            >
                Correct!
            </div>
        ): (
            <div
                className="flex flex-col justify-center border-l-[3px] border-l-[#FF0000] bg-[#F9E8E2] h-20 text-[1rem] px-2 font-bold mt-6 mb-4"
            >
                <p className="font-bold">Not quite!</p>
                <p>The correct answer is: <span className="font-bold">{current.wordText}</span>
                </p>
            </div>
        );

        const row = {
            question: scrambledWord,
            userAnswer: answer,
            answer: current.wordText
        }

        setResults((prev) => [...prev, row]);

        setAnswerText(answerText);
        setShowAnswer(true);
    };

    const handleNextClick = () => {
        setShowAnswer(false);
        if (answerRef.current) answerRef.current.value = "";
        setCurrentQuestion((prev) => (prev + 1));
    };

    const handleRevealHint = () => {
        setRevealHint(true);
    }

    const handleSeeResultsClick = () => {
        setShowResults(true);
    };

    const isLastQuestion = currentQuestion === questionSet.length - 1;

    let rightButtonLabel = "";
    let rightButtonMethod = () => {};

    if (currentQuestion < questionSet.length) {
        if (!showAnswer) {
            rightButtonLabel = "Check answer";
            rightButtonMethod = handleCheckAnswerClick;
        } else if (isLastQuestion) {
            rightButtonLabel = "See results";
            rightButtonMethod = handleSeeResultsClick;
        } else {
            rightButtonLabel = "Next";
            rightButtonMethod = handleNextClick;
        }
    }

    const current = questionSet[currentQuestion];

    const scrambledWord = useMemo(
        () => (current ? scrambledEntry(current.wordText) : "")
        , [current]);

    questions = [...questions, scrambledWord];

    return (
        <>
            { showSession ? (
                    <ScreenCard
                        onSessionButtonClick={handleSessionButtonClick}
                        onPracticeClick={handlePracticeClick}
                        sessionSelected={numberQuestions.toString()}
                    >
                        <Dropdown
                            type="category"
                            firstOption="All words"
                            label="Category"
                            options={categories}
                            value={category}
                            onChange={handleCategoryChange}
                        />
                    </ScreenCard>
                ) : !showResults ? (
                    <>
                        <Card
                            leftButtonLabel="Exit session"
                            rightButtonLabel={rightButtonLabel}
                            onLeftButtonClick={handleExitSessionClick}
                            onRightButtonClick={rightButtonMethod}
                        >
                            {
                                questionSet.length >= numberQuestions && current ? (
                                    <>
                                        <div>
                                            <span
                                                className="text-[0.75rem] md:text-[2.5rem] lg:text-[2.5rem] font-bold tracking-[1.5px] bg-[#000000] text-[#FFF8EB] rounded-[6px] py-2 px-4"
                                            >
                                                {scrambledWord}
                                            </span>
                                        </div>
                                        {
                                            !revealHint ? (
                                            <button
                                                onClick={handleRevealHint}
                                                className="border-[0.5px] border-gray-300 bg-[#FFF8EB] rounded-[3px] text-[0.85rem] md:text-[1.25rem] lg:text-[1.25rem] mt-4 py-2 px-4 text-[#000000] font-bold mb-4"
                                            >
                                                Hint
                                            </button>
                                            ) : <p
                                                className="text-[#637789] text-[0.85rem] md:text-[1.25rem] lg:text-[1.25rem] font-bold mt-4 mb-4"
                                            >
                                                    {current.translation}
                                                </p>
                                        }
                                        <p
                                            className="text-[#637789] text-[0.85rem] md:text-[1.25rem] lg:text-[1.25rem] mb-4"
                                        >
                                            Type the word with its accents.
                                        </p>
                                        <input
                                            type="text"
                                            ref={answerRef}
                                            id="answer"
                                            name="answer"
                                            placeholder="Type your answer"
                                            className="w-full border-[0.5px] border-gray-300 px-4 py-2 mb-4 rounded-[6px] bg-[#FFFAF2] text-[0.85rem] md:text-[1.25rem] lg:text-[1.25rem]"
                                        />
                                        {showAnswer && (
                                            <div>
                                                <div>{answerText}</div>
                                                <div className="mt-3"><SpeakButton text={current.wordText} label="Listen to the word" /></div>
                                            </div>
                                        )}
                                    </>
                                ) : null
                            }
                        </Card>
                    </>
                ) : (
                    <SummaryCard
                        practiceHref="#"
                        chooseHref="/"
                    >
                        <p className="text-[1rem] text-[#C9362B] font-bold">SESSION COMPLETE</p>
                        <h3 className="text-[1.6rem] font-bold">{numberCorrect} of {numberQuestions} correct</h3>
                        <p
                            className="text-gray-400 text-[1rem] mb-4"
                        >
                            Review the corrections, then take another pass.
                        </p>

                        <div>
                            <table
                                className="w-full text-[1rem] border-t-[0.5px] border-gray-300"
                            >
                                <tbody>
                                    {
                                        results.map((result) => (
                                            <tr
                                                key={result.question}
                                                className="border-b-[0.5px] border-gray-300 h-9"
                                            >
                                                <td>
                                                    <div className="mt-4 mb-4 text-[1rem]">
                                                        <div className="text-gray-400 text-[1rem]">Prompt</div>
                                                        <div className="font-bold">{result.question}</div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="mt-4 mb-4 text-[1rem]">
                                                        <div className="text-gray-400">Answer</div>
                                                        {
                                                            result.userAnswer === result.answer ? (
                                                                <div className="text-[#29903B] font-bold">{result.answer}</div>
                                                            ) : (
                                                                <div className="text-[#C9362B] font-bold">{result.userAnswer} &#8594; {result.answer}</div>
                                                            )
                                                        }
                                                    </div>
                                                </td>
                                                <td className="mt-4 mb-4 text-[1rem]">
                                                    {
                                                        result.userAnswer === result.answer ? (
                                                            <span className="text-[#29903B]">&#10004;</span>
                                                        ) : (
                                                            <span className="text-[#C9362B]">&#10006;</span>
                                                        )
                                                    }
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        </div>
                    </SummaryCard>
                )
            }
        </>
    );
};

export default Scramble;