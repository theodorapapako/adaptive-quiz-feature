import { Box, Button, Container, FormControl, FormControlLabel, Radio, RadioGroup, Typography} from "@mui/material";
import Header from "../components/Header";
import { questions } from "../data/questions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StaticQuestion() {
  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(1);
  const [startTime] = useState(Date.now());
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const question = questions[currentQuestion];
  const currentFormat = question.formats.standard;

  const [showFeedback, setShowFeedback] = useState(false);

  const selectedOption = currentFormat.options.find(
    (option) => option.id === selectedAnswer
  );

  const correctOption = currentFormat.options.find(
    (option) => option.isCorrect
  );

  const getQuestionScore = () => {
    if (!selectedOption?.isCorrect) return 0;
    return attempts === 1 ? 2.5 : 1.25;
  };

  const handleVerify = () => {
    setShowFeedback(true);
  };

  const handleTryAgain = () => {
    setSelectedAnswer("");
    setShowFeedback(false);
    setAttempts(2);
  };

  const handleNextQuestion = () => {
    const updatedScore = score + getQuestionScore();

    if (currentQuestion < questions.length - 1) {
      setScore(updatedScore);
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
      setAttempts(1);
    } else {
      const endTime = Date.now();
      const durationInSeconds = Math.floor((endTime - startTime) / 1000);
      
      navigate("/static-results", {
        state: {
          score: updatedScore,
          durationInSeconds: durationInSeconds,
        },
      });
    }
  };

  return (
    <>
      <Header />
      <Container maxWidth={false} sx={{  maxWidth: "1200px", mt: 8, mb: 8 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h5">Question {currentQuestion + 1} of {questions.length}</Typography>
          <Button variant="text" sx={{ textTransform: "none" }} >Return to course</Button>
        </Box>

        <Box sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 4, mb: 4 }}>
          <Typography variant="body1" sx={{ mb: 3, fontWeight: 500 }}>
            {currentFormat.question}
          </Typography>

          <FormControl>
            <RadioGroup
              value={selectedAnswer}
              onChange={(event) => setSelectedAnswer(event.target.value)}
            >
              {currentFormat.options.map((option) => (
                <FormControlLabel
                  key={option.id}
                  value={option.id}
                  control={<Radio />}
                  disabled={showFeedback}
                  label={option.text}
                   sx={{ m: 0, px: 2, py: 1, borderRadius: 2, width: "100%",  bgcolor: attempts === 2 && showFeedback && option.isCorrect ? "#e8f5e9" : "transparent" }}
                />
              ))}
            </RadioGroup>
          </FormControl>

          {showFeedback && selectedOption && (
            <Box sx={{ mt: 4, p: 3, borderRadius: 2, bgcolor: selectedOption.isCorrect ? "#c1f3c5" : "#ffd9de" }}>
              <Typography variant="h6" fontWeight={700}>{selectedOption.isCorrect ? "Correct!" : "Incorrect"}</Typography>

              {attempts === 2 && !selectedOption.isCorrect && (
                <Box sx={{ mt: 2 }}>
                  <Typography><strong>The correct answer is:</strong> {correctOption.text}</Typography>
                </Box>
              )}
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", mt: 5 }}>
          {!showFeedback && (
            <Button variant="contained" size="large" disabled={!selectedAnswer} sx={{ textTransform: "none" }} onClick={handleVerify}>Verify</Button>            
          )}

          {showFeedback && selectedOption && !selectedOption.isCorrect && attempts === 1 && (
            <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={handleTryAgain}>Try again</Button>
          )}

          {showFeedback && selectedOption && (selectedOption.isCorrect || attempts === 2) && (
            <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={handleNextQuestion}>{currentQuestion === questions.length - 1 ? "Finish quiz" : "Next"}</Button>
          )}          
        </Box>

      </Container>
    </>
  );
}

export default StaticQuestion;
