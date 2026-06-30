import {Button, Container, Typography,} from "@mui/material";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: 8, display: "flex", textAlign: "center", justifyContent: "center", flexDirection: "column"}}>
      <Typography variant="h4" gutterBottom>Adaptive Quizzes for Quantum Computing E-learning Platforms</Typography>

      <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8,}}>
        This prototype was developed as part of a Master's thesis in Digital
        Innovation at the Universidad Politécnica de Madrid and carried out
        during an internship at Quandela. The purpose of the research is to 
        investigate how adaptive quizzes can be designed in quantum computing 
        e-learning platforms to better support learners. The evaluation of 
        the prototype aims to assess whether the prototype developed improves 
        the overall learning experience and better supports learners of diverse 
        backgrounds.
      </Typography>

      <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8}}>
        Since this is a prototype, not all buttons are operable. However, all actions essential for completing the quiz are available.
      </Typography>

      <Typography variant="body1" sx={{mb: 3, lineHeight: 1.8}}>For any questions, please contact Theodora Papakonstantinou at <strong>theodora.papakonstantinou@alumnos.upm.es</strong>.</Typography>

      <Typography variant="h6" sx={{mt: 4, mb: 3, lineHeight: 1.8}} >Please select a version of the prototype at random.</Typography>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "24px", width: "100%" }}
>
        <Button variant="contained" size="large" sx={{ minWidth: 220, textTransform: "none" }} onClick={() => navigate("/static")}>Version A</Button>
        <Button variant="contained" size="large" sx={{ minWidth: 220, textTransform: "none" }} onClick={() => navigate("/adaptive")}>Version B</Button>
      </div>
    
    </Container>
  );
}

export default LandingPage;