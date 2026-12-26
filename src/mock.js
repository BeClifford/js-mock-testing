const finishQuiz = (score, total, saveScore) => {
  const scoreInPercentage = (score / total) * 100;
  saveScore(scoreInPercentage);

  if (scoreInPercentage >= 50) {
    console.log("Pass");
  } else {
    console.log("Try Again");
  }
};
