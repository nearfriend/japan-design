import React from "react";
import HeaderSection from "./components/HeaderSection";
import SecondSection from "./components/SecondSection";
import ThirdSection from "./components/ThirdSection";
import "./styles/App.css"
export default function App() {
  return (
    <div className="main relative w-full max-w-xl m-auto">
      <HeaderSection />
      <SecondSection />
      <ThirdSection />
    </div>
  );
}
