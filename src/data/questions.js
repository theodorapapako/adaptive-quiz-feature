import q1Visual from "../assets/q1_visual.png";
import q2Visual from "../assets/q2_visual.png";
import q3Visual from "../assets/q3_visual.png";
import q4Visual from "../assets/q4_visual.png";

export const questions = [
  {
    id: 1,
    topic: "The Quantum Computer",
    formats: {
      standard: {
        question: "After running a quantum circuit many times, what is the actual output of a quantum computer?",

        options: [
          {
            id: "A",
            text: "The final quantum state |psi>",
            isCorrect: false,
            feedback: "The quantum state cannot be observed directly and measuring it produces a classical result.",
          },
          {
            id: "B",
            text: "A probability distribution over classical bit strings",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "A list of amplitudes alpha_i",
            isCorrect: false,
            feedback: "Amplitudes describe the quantum state mathematically but cannot be measured directly.",
          },
        ],
      },

      hint: {
        question: "After running a quantum circuit many times, what is the actual output of a quantum computer?",
        hint: "A single run produces a classical bit string.",

        options: [
          {
            id: "A",
            text: "The final quantum state |psi>",
            isCorrect: false,
            feedback: "The quantum state cannot be observed directly and measuring it produces a classical result.",
          },
          {
            id: "B",
            text: "A probability distribution over classical bit strings",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "A list of amplitudes alpha_i",
            isCorrect: false,
            feedback: "Amplitudes describe the quantum state mathematically but cannot be measured directly.",
          },
        ],
      },

      visual: {
        question: "After running a quantum circuit many times, what is the actual output of a quantum computer?",
        visual: q1Visual,

        options: [
          {
            id: "A",
            text: "The final quantum state |psi>",
            isCorrect: false,
            feedback: "The quantum state cannot be observed directly and measuring it produces a classical result.",
          },
          {
            id: "B",
            text: "A probability distribution over classical bit strings",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "A list of amplitudes alpha_i",
            isCorrect: false,
            feedback: "Amplitudes describe the quantum state mathematically but cannot be measured directly.",
          },
        ],
      },

      example: {
        question: "You run the same quantum circuit many times and obtain different bit strings, such as 1010, 0111, and 1100. What is the actual output of a quantum computer?",

        options: [
          {
            id: "A",
            text: "The final quantum state |psi>",
            isCorrect: false,
            feedback: "The quantum state cannot be observed directly and measuring it produces a classical result.",
          },
          {
            id: "B",
            text: "A probability distribution over classical bit strings",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "A list of amplitudes alpha_i",
            isCorrect: false,
            feedback: "Amplitudes describe the quantum state mathematically but cannot be measured directly.",
          },
        ],
      },

      challenging: {
        question: "What information can be directly obtained by measuring the output of a quantum circuit run many times?",

        options: [
          {
            id: "A",
            text: "The final quantum state |psi>",
            isCorrect: false,
            feedback: "The quantum state cannot be observed directly and measuring it produces a classical result.",
          },
          {
            id: "B",
            text: "A probability distribution over classical bit strings",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "A list of amplitudes alpha_i",
            isCorrect: false,
            feedback: "Amplitudes describe the quantum state mathematically but cannot be measured directly.",
          },
        ],
      },
    },
  },

    {
    id: 2,
    topic: "Fock states",
    formats: {
      standard: {
        question: "Select the Fock state with 3 photons and 5 modes.",

        options: [
          {
            id: "A",
            text: "|2,2,1>",
            isCorrect: false,
            feedback: "This state has 5 photons and 3 modes.",
          },
          {
            id: "B",
            text: "|2,0,1,0,0>",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "|1,1,1,1,0>",
            isCorrect: false,
            feedback: "This state has 5 modes but contains 4 photons.",
          },
        ],
      },

      hint: {
        question: "Select the Fock state with 3 photons and 5 modes.",
        hint: "Count both the total number of photons and the number of modes.",

        options: [
          {
            id: "A",
            text: "|2,2,1>",
            isCorrect: false,
            feedback: "This state has 5 photons and 3 modes.",
          },
          {
            id: "B",
            text: "|2,0,1,0,0>",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "|1,1,1,1,0>",
            isCorrect: false,
            feedback: "This state has 5 modes but contains 4 photons.",
          },
        ],
      },

      visual: {
        question: "Select the Fock state with 3 photons and 5 modes.",
        visual: q2Visual,

        options: [
          {
            id: "A",
            text: "|2,2,1>",
            isCorrect: false,
            feedback: "This state has 5 photons and 3 modes.",
          },
          {
            id: "B",
            text: "|2,0,1,0,0>",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "|1,1,1,1,0>",
            isCorrect: false,
            feedback: "This state has 5 modes but contains 4 photons.",
          },
        ],
      },

      example: {
        question: "The Fock state ∣1,0,1,0⟩ contains 2 photons in 4 modes. Select the Fock state with 3 photons and 5 modes.",

        options: [
          {
            id: "A",
            text: "|2,2,1>",
            isCorrect: false,
            feedback: "This state has 5 photons and 3 modes.",
          },
          {
            id: "B",
            text: "|2,0,1,0,0>",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "|1,1,1,1,0>",
            isCorrect: false,
            feedback: "This state has 5 modes but contains 4 photons.",
          },
        ],
      },

      challenging: {
        question: "Select the Fock state with 3 photons and 5 modes.",

        options: [
          {
            id: "A",
            text: "|2,2,1>",
            isCorrect: false,
            feedback: "This state has 5 photons and 3 modes.",
          },
          {
            id: "B",
            text: "|2,0,1,0,0>",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "C",
            text: "|1,1,1,1,0>",
            isCorrect: false,
            feedback: "This state has 5 modes but contains 4 photons.",
          },
        ],
      },
    },
  },

    {
    id: 3,
    topic: "Parallelism",
    formats: {
      standard: {
        question: "What is the primary source of parallelism in a Quantum Processing Unit (QPU)?",

        options: [
          {
            id: "A",
            text: "Parallelism arises from superposition and entanglement",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Parallelism is simulated by repeated measurements",
            isCorrect: false,
            feedback: "Repeated measurements only collect outcomes.",
          },
          {
            id: "C",
            text: "QPUs internally contain hidden classical cores",
            isCorrect: false,
            feedback: "Quantum computations rely on qubits and quantum mechanics.",
          },
        ],
      },

      hint: {
        question: "What is the primary source of parallelism in a Quantum Processing Unit (QPU)?",
        hint: "Remember the two key quantum phenomena that give QPUs their advantage.",

        options: [
          {
            id: "A",
            text: "Parallelism arises from superposition and entanglement",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Parallelism is simulated by repeated measurements",
            isCorrect: false,
            feedback: "Repeated measurements only collect outcomes.",
          },
          {
            id: "C",
            text: "QPUs internally contain hidden classical cores",
            isCorrect: false,
            feedback: "Quantum computations rely on qubits and quantum mechanics.",
          },
        ],
      },

      visual: {
        question: "What is the primary source of parallelism in a Quantum Processing Unit (QPU)?",
        visual: q3Visual,

        options: [
          {
            id: "A",
            text: "Parallelism arises from superposition and entanglement",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Parallelism is simulated by repeated measurements",
            isCorrect: false,
            feedback: "Repeated measurements only collect outcomes.",
          },
          {
            id: "C",
            text: "QPUs internally contain hidden classical cores",
            isCorrect: false,
            feedback: "Quantum computations rely on qubits and quantum mechanics.",
          },
        ],
      },

      example: {
        question: "A classical computer checks possible solutions one after another, while a QPU can represent multiple possibilities during a computation. What is the primary source of parallelism in a Quantum Processing Unit (QPU)?",

        options: [
          {
            id: "A",
            text: "Parallelism arises from superposition and entanglement",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Parallelism is simulated by repeated measurements",
            isCorrect: false,
            feedback: "Repeated measurements only collect outcomes.",
          },
          {
            id: "C",
            text: "QPUs internally contain hidden classical cores",
            isCorrect: false,
            feedback: "Quantum computations rely on qubits and quantum mechanics.",
          },
        ],
      },

      challenging: {
        question: "Which statement correctly explains why a QPU can represent many computational possibilities simultaneously during execution?",

        options: [
          {
            id: "A",
            text: "It arises from superposition and entanglement",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "It is simulated by repeated measurements",
            isCorrect: false,
            feedback: "Repeated measurements only collect outcomes.",
          },
          {
            id: "C",
            text: "QPUs internally contain hidden classical cores",
            isCorrect: false,
            feedback: "Quantum computations rely on qubits and quantum mechanics.",
          },
        ],
      },
    },
  },

    {
    id: 4,
    topic: "Quantum speedup",
    formats: {
      standard: {
        question: "Which statement about quantum speedup is correct?",

        options: [
          {
            id: "A",
            text: "Quantum speedup must be evaluated relative to the best known classical algorithm",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Any exponential quantum speedup guarantees practical advantage",
            isCorrect: false,
            feedback: "Exponential speedup does not always translate into a practical advantage because real-world factors also matter.",
          },
          {
            id: "C",
            text: "Grover’s algorithm provides exponential speedup",
            isCorrect: false,
            feedback: "Grover's algorithm provides a quadratic speedup.",
          },
        ],
      },

      hint: {
        question: "Which statement about quantum speedup is correct?",
        hint: "Think about how the performance of an algorithm is measured.",

        options: [
          {
            id: "A",
            text: "Quantum speedup must be evaluated relative to the best known classical algorithm",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Any exponential quantum speedup guarantees practical advantage",
            isCorrect: false,
            feedback: "Exponential speedup does not always translate into a practical advantage because real-world factors also matter.",
          },
          {
            id: "C",
            text: "Grover’s algorithm provides exponential speedup",
            isCorrect: false,
            feedback: "Grover's algorithm provides a quadratic speedup.",
          },
        ],
      },

      visual: {
        question: "Which statement about quantum speedup is correct?",
        visual: q4Visual,

        options: [
          {
            id: "A",
            text: "Quantum speedup must be evaluated relative to the best known classical algorithm",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Any exponential quantum speedup guarantees practical advantage",
            isCorrect: false,
            feedback: "Exponential speedup does not always translate into a practical advantage because real-world factors also matter.",
          },
          {
            id: "C",
            text: "Grover’s algorithm provides exponential speedup",
            isCorrect: false,
            feedback: "Grover's algorithm provides a quadratic speedup.",
          },
        ],
      },

      example: {
        question: "A researcher develops a new quantum algorithm that is faster than one existing classical algorithm. Which statement about quantum speedup is correct?",

        options: [
          {
            id: "A",
            text: "They must evaluate it relative to the best known classical algorithm to claim quantum speedup",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Achieving an exponential quantum speedup guarantees a practical advantage",
            isCorrect: false,
            feedback: "Exponential speedup does not always translate into a practical advantage because real-world factors also matter.",
          },
          {
            id: "C",
            text: "If the algorithm is based on Grover's algorithm, it provides an exponential speedup",
            isCorrect: false,
            feedback: "Grover's algorithm provides a quadratic speedup.",
          },
        ],
      },

      challenging: {
        question: "Which statement is correct?",

        options: [
          {
            id: "A",
            text: "Quantum speedup must be evaluated relative to the best known classical algorithm",
            isCorrect: true,
            feedback: "",
          },
          {
            id: "B",
            text: "Quantum speedup must be evaluated relative to a classical algorithm",
            isCorrect: false,
            feedback: "Exponential speedup does not always translate into a practical advantage because real-world factors also matter.",
          },
          {
            id: "C",
            text: "Grover’s algorithm provides exponential speedup",
            isCorrect: false,
            feedback: "Grover's algorithm provides a quadratic speedup.",
          },
        ],
      },
    },
  },
];