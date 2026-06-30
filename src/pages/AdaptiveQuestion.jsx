import { Box, Button, Container, FormControl, FormControlLabel, Radio, RadioGroup, Typography, Alert} from "@mui/material";
import Header from "../components/Header";
import { questions } from "../data/questions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdaptiveQuestion() {
  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [attempts, setAttempts] = useState(1);
  const [wrongTopics, setWrongTopics] = useState([]);
  const [startTime] = useState(Date.now());
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const formatOrder = ["standard", "hint", "visual", "example"];
  const [currentFormatName, setCurrentFormatName] = useState("standard");
  const question = questions[currentQuestion];
  const currentFormat = question.formats[currentFormatName];

  const [showFeedback, setShowFeedback] = useState(false);

  const selectedOption = currentFormat.options.find(
    (option) => option.id === selectedAnswer
  );

  const correctOption = currentFormat.options.find(
    (option) => option.isCorrect
  );

  const getQuestionScore = () => {
    if (!selectedOption?.isCorrect) return 0;
    return {1: 2.5, 2: 1.8, 3: 1.2, 4: 0.5}[attempts];
  };

  const getNextFormatName = () => {
    const currentIndex = formatOrder.indexOf(currentFormatName);
    const nextIndex = (currentIndex + 1) % formatOrder.length;

    return formatOrder[nextIndex];
  };

  const getNextStartingFormat = () => {
    if (!selectedOption?.isCorrect) return "hint";

    if (correctStreak >= 2) {
      if (currentFormatName === "standard") return "challenging";
      if (currentFormatName === "challenging") return "challenging";
      return "standard";
    }

    return currentFormatName;
  };

  const handleVerify = () => {
    if (selectedOption?.isCorrect) {
      setCorrectStreak((prev) => prev + 1);
    } else {
      setCorrectStreak(0);
    }

    setShowFeedback(true);
  };

  const handleTryAgain = () => {
    const nextFormat = getNextFormatName();

    setCurrentFormatName(nextFormat || "example");
    setSelectedAnswer("");
    setShowFeedback(false);
    setAttempts((prev) => prev + 1);
  };

  const handleNextQuestion = () => {
    const updatedScore = score + getQuestionScore();
    const updatedWrongTopics = attempts > 1 ? [...wrongTopics, question.id] : wrongTopics;
 
    const nextStartingFormat = getNextStartingFormat();

    if (currentQuestion < questions.length - 1) {
      setScore(updatedScore);
      setWrongTopics(updatedWrongTopics);
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
      setCurrentFormatName(nextStartingFormat);
      setAttempts(1);
    } else {
      const endTime = Date.now();
      const durationInSeconds = Math.floor((endTime - startTime) / 1000);
      
      navigate("/adaptive-results", {
        state: {
          score: updatedScore,
          durationInSeconds: durationInSeconds,
          wrongTopics: updatedWrongTopics,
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
          <Box sx={{ display: "flex", gap: 4, alignItems: "flex-start" }}>
            <Box sx={{ flex: 3 }}>
              <Typography variant="body1" sx={{ mb: 3, fontWeight: 500 }}>
                {currentFormat.question}
              </Typography>

              {currentFormat.hint && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  {currentFormat.hint}
                </Alert>
              )}

              <FormControl fullWidth>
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
                      sx={{ m: 0, px: 2, py: 1, borderRadius: 2, width: "100%", bgcolor: attempts === 4 && showFeedback && !selectedOption?.isCorrect && option.isCorrect ? "#e8f5e9" : "transparent" }}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Box>

            {currentFormat.visual && (
              <Box sx={{ flex: 2, display: "flex", justifyContent: "center" }}>
                <Box
                  component="img"
                  src={currentFormat.visual}
                  alt="Question visual"
                  sx={{
                    maxWidth: "100%",
                    maxHeight: 300,
                    borderRadius: 2,
                  }}
                />
              </Box>
            )}
          </Box>          

          {showFeedback && selectedOption && (
            <Box sx={{ mt: 4, p: 3, borderRadius: 2, bgcolor: selectedOption.isCorrect ? "#c1f3c5" : "#ffd9de" }}>
              <Typography variant="h6" fontWeight={700}>{selectedOption.isCorrect ? "Correct!" : "Incorrect"}</Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8 }}>{selectedOption.feedback}</Typography>

              {attempts === 4 && !selectedOption.isCorrect && (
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

          {showFeedback && selectedOption && !selectedOption.isCorrect && attempts < 4 && (
            <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={handleTryAgain}>Try again</Button>
          )}

          {showFeedback && selectedOption && (selectedOption.isCorrect || attempts ===4 ) && (
            <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={handleNextQuestion}>{currentQuestion === questions.length - 1 ? "Finish quiz" : "Next"}</Button>
          )}          
        </Box>

      </Container>
    </>
  );
}

export default AdaptiveQuestion;
