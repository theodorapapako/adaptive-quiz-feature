import { HashRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Static from "./pages/Static";
import StaticLearningContent from "./pages/StaticLearningContent";
import StaticQuestion from "./pages/StaticQuestion";
import StaticResults from "./pages/StaticResults";
import Adaptive from "./pages/Adaptive";
import AdaptiveLearningContent from "./pages/AdaptiveLearningContent";
import AdaptiveQuestion from "./pages/AdaptiveQuestion";
import AdaptiveResults from "./pages/AdaptiveResults";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/static" element={<Static />} />
        <Route path="/static-content" element={<StaticLearningContent />} />
        <Route path="/static-question" element={<StaticQuestion />} />
        <Route path="/static-results" element={<StaticResults />} />
        <Route path="/adaptive" element={<Adaptive />} />
        <Route path="/adaptive-content" element={<AdaptiveLearningContent />} />
        <Route path="/adaptive-question" element={<AdaptiveQuestion />} />
        <Route path="/adaptive-results" element={<AdaptiveResults />} />
      </Routes>
    </HashRouter>
  );
}

export default App;