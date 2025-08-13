import React from "react";
import "./App.css";
import { 
  Header, 
  HeroSection, 
  StatsSection, 
  ServicesSection, 
  NonprofitSection, 
  Footer 
} from './components';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <NonprofitSection />
      <Footer />
    </div>
  );
}

export default App;