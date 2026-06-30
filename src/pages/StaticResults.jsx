import { Typography, Container, Box, Button, Alert } from "@mui/material";
import Header from "../components/Header";
import { useLocation, useNavigate } from "react-router-dom";

function StaticResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const durationInSeconds = location.state?.durationInSeconds ?? 0;
  const score = location.state?.score ?? 0;
  const minutes = Math.floor(durationInSeconds / 60);
  const seconds = durationInSeconds % 60;

  const getPerformanceOverview = () => {
    if (score >= 5) {
      return "You have successfully completed the quiz! You can now proceed to the next lesson of the course.";
    } else {
      return "Unfortunately you did not achieve the minimum grade required to unlock the next lesson. Review the lesson materials before trying again.";
    }
  };

  return (
    <>
      <Header />
      <Container maxWidth={false} sx={{  maxWidth: "1200px", mt: 8, mb: 8 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h3">Introduction to Quantum Computing</Typography>
          <Button variant="text" sx={{ textTransform: "none" }}>Return to course</Button>
        </Box>
        <Typography variant="h5">Results Summary</Typography>

        <Box
          sx={{
            bgcolor: "#f0f6fc",
            border: "1px solid #e0e0e0",
            borderRadius: 2,
            p: 4,
            mt: 4,
            mb: 5,
          }}
        >

          <Box sx={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
            
            <Box>
              <Typography variant="body1" color="text.secondary">Time</Typography>
              <Typography variant="h5" fontWeight={700}>{minutes} min {seconds} sec</Typography>
            </Box>

            <Box>
              <Typography variant="body1" color="text.secondary">Grade</Typography>
              <Typography variant="h5" fontWeight={700}>{score.toFixed(2)} / 10.00</Typography>
            </Box>
          </Box>
        </Box>

      <Typography variant="h5" sx={{ mt: 3, fontWeight: 700, color: score >= 5 ? "success.main" : "error.main"}}>
        {score >= 5 ? "Quiz passed" : "Quiz failed"}
      </Typography>

      <Typography variant="body1" sx={{mb: 1, lineHeight: 2,}}>
        {getPerformanceOverview()}
      </Typography>
      
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 5 }}>
        <Button variant="outlined" size="large" sx={{ textTransform: "none" }} onClick={() => navigate("/static")} >Try again</Button>
        <Button variant="contained" size="large" sx={{ textTransform: "none" }} disabled={score < 5} >Next lesson</Button>
      </Box>

      <Alert severity="warning" sx={{ mt: 3 }}>You will need the information displayed in this page to fill in the questionnaire. You will be evaluating version A.</Alert>

    </Container>
    </> 
  );
}

export default StaticResultsPage;
