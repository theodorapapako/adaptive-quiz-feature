import { Box, Button, Container, Typography, List, ListItem, ListItemText, Table, TableBody, TableCell, TableContainer, TableRow, Paper } from "@mui/material";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function AdaptiveLearningContentPage() {
  const navigate = useNavigate();
  
  return (
    <>
      <Header />
      <Container maxWidth={false} sx={{  maxWidth: "1200px", mt: 8, mb: 8 }}>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          
          <Typography variant="h3">Introduction to Quantum Computing</Typography>
          <Button variant="text" sx={{ textTransform: "none" }}>Return to course</Button>
        </Box>

        <Typography variant="h5" sx={{ mb: 3 }}>Lesson 1 Revision</Typography>        

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>What is a Quantum Computer?</Typography>
        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8}}>
          “A quantum computer is a machine designed to use the principles of 
          quantum mechanics to do things which are fundamentally impossible for 
          any computer which only uses classical physics.” <br/>
          -Montanaro, A. Quantum algorithms: an overview. npj Quantum Inf 2, 15023 (2016).
        </Typography>

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>Key Ingredients of a Quantum Computer</Typography>
        <Typography variant="body1" sx={{lineHeight: 1.8}}>
          Quantum mechanics has certain bizarre features which do not occur in standard, or “classical” physics, such as:
        </Typography>
        <ol style={{ margin: "0 0 8px 0" }}>
          <li><Typography variant="body1">Superposition. If a system can be in state A or state B, it can also be in a “mixture” of the two states.</Typography></li>
          <li><Typography variant="body1">Measurement. If we measure a system, we see either A or B, probabilistically.</Typography></li>
          <li><Typography variant="body1">Collapse. Any further measurements will give the same result.</Typography></li>
          <li><Typography variant="body1">Entanglement. There exist systems of multiple parts which cannot be described only in terms of their constituent parts.</Typography></li>
          <li><Typography variant="body1">Decoherence. Decoherence is the process by which a quantum system interacting with its environment loses its quantum properties, like superposition and entanglement, and appears to behave more classically.</Typography></li>
        </ol>

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>Running a program on a Quantum Computer</Typography>
        <Typography variant="body1" sx={{lineHeight: 1.8}}>
          For a given circuit run the following n samples time:
        </Typography>
        <ol style={{ margin: 0 }}>
          <li><Typography variant="body1">Initialize state</Typography></li>
          <li><Typography variant="body1">Apply each of the operations of the circuit</Typography></li>
          <li><Typography variant="body1">Make a measurement</Typography></li>
        </ol>
        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8}}>The output of the quantum computer is the probability distribution of the measured states.</Typography>

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>From CPU to GPU to QPU</Typography>
        <TableContainer sx={{ mb: 3 }}>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>CPU</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>GPU</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>QPU</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Several Cores</TableCell>
                <TableCell>Thousands of Cores</TableCell>
                <TableCell>One Core</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Low Latency / High Speed</TableCell>
                <TableCell>High Data Throughput</TableCell>
                <TableCell>Low Speed</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Serial Processing</TableCell>
                <TableCell>Massive Parallel computing</TableCell>
                <TableCell>Perform Sampling</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Limited simultaneous operations</TableCell>
                <TableCell>Limited Multitasking</TableCell>
                <TableCell>Parallelism through Superposition</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Large Memory Capacity</TableCell>
                <TableCell>Low Memory</TableCell>
                <TableCell>Tiny Memory Capacity</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Good at General Purpose</TableCell>
                <TableCell>Good at Parallel/Graphics Problems</TableCell>
                <TableCell>Good at Specific/Combinatorial Problems</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>Quantum Algorithm Complexity</Typography>
        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8}}>
          Quantum speedup is corresponding to Q(n)/C(n) where C(n) is based on best 
          known classical algorithm. Remember that most of the time, this best classical algorithm might not be known! <br/>
          Speedup can be different over P or BPP complexity analysis.
        </Typography>

        <Typography variant="h6"  sx={{fontWeight: "bold"}}>What is a Fock State?</Typography>
        <Typography variant="body1" sx={{mb: 1, lineHeight: 1.8}}>
          A Fock state is a way to describe the distribution of photons across different modes. For example,
          the Fock state |1,1,0⟩ means there is 1 photon in the first mode, 1 photon in the second mode, and 0 
          in the third. The Fock state |2,0⟩ means there are 2 photons in the first mode and 0 in the second. We 
          can write a general Fock state as |n1,n2,…,nm⟩, where n1,n2,…,nm are the number of photons in each mode, 
          and the total number of photons is n=n1+n2+…+nm.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", mt: 5 }}>
          <Button variant="contained" size="large" sx={{ textTransform: "none" }} onClick={() => navigate("/adaptive")}>Go to quiz</Button>
        </Box>

      </Container>
    </>
  );
}

export default AdaptiveLearningContentPage;
