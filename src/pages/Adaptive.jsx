import { Box, Button, Container, Typography } from "@mui/material";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function AdaptiveQuizPage() {
  const navigate = useNavigate();
  
  return (
    <>
      <Header />
      <Container maxWidth={false} sx={{  maxWidth: "1200px", mt: 8, mb: 8 }}>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          
          <Typography variant="h3">Introduction to Quantum Computing</Typography>
          <Button variant="text" sx={{ textTransform: "none" }}>Return to course</Button>
        </Box>

        <Typography variant="h5">Lesson 1 Quiz</Typography>        
        
        <Box sx={{ 
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #e0e0e0",
            borderBottom: "1px solid #e0e0e0",
            py: 1,
            mb: 3,
            mt: 2
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">Questions</Typography>
            <Typography>4</Typography>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary">Maximum grade</Typography>
            <Typography>10.00</Typography>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary">Time available</Typography>
            <Typography>Unlimited</Typography>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary">Attempts</Typography>
            <Typography>Unlimited</Typography>
          </Box>
        </Box>

        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8,}}>
        This quiz is designed to help you assess and reinforce your understanding 
        of the concepts covered in Lesson 1. Successfully completing the quiz unlocks 
        the next lesson on the learning path.
        </Typography>

        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8,}}>
          This is an adaptive quiz. After submitting each question, you will receive 
          feedback to help you reflect on your answer before trying again. You can try each 
          question 4 times. The format of the questions may adjust based on your performance, 
          in order to better support you and match your learning needs. At the end, you will 
          receive an overview of your performance alongside personalized recommendations for 
          further study.
        </Typography>

        <Typography variant="body2" sx={{mb: 1, lineHeight: 1.8,}}>
          You can disable this feature in your profile settings.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 5 }}>
          <Button variant="outlined" size="large" sx={{ textTransform: "none" }} onClick={() => navigate("/adaptive-content")}>Revise lesson</Button>
          <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={() => navigate("/adaptive-question")}>Start quiz</Button>
        </Box>

      </Container>
    </>
  );
}

export default AdaptiveQuizPage;
