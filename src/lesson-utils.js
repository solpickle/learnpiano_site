export function getSelfCheckQuestions(lessonContent) {
  return Array.isArray(lessonContent?.selfChecks) ? lessonContent.selfChecks : [];
}

export function evaluateSelfCheck(question, selectedOptionId) {
  const selectedOption = question.options.find(({ id }) => id === selectedOptionId);
  if (!selectedOption) return { correct: false, feedback: "Choose one of the answers to see an explanation." };
  const correct = selectedOptionId === question.correctOptionId;
  return {
    correct,
    feedback: correct ? question.explanation : question.tryAgain,
  };
}
