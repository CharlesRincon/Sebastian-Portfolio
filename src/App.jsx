import { MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stack from "./components/Stack";
import Games from "./components/Games";
import Now from "./components/Now";
import Apps from "./components/Apps";
import Footer from "./components/Footer";

function App() {
  return (
    // "user": visitors with reduced motion get fades only, no movement.
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-hidden bg-bg">
      <Header />

      <main>
        <Hero />
        <Stack />
        <Games />
        <Now />
        <Apps />
      </main>

      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;
