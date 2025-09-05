import DarkModeWrapper from "./components/DarkModeWrapper";
import Hero from "./components/Hero";
import FluidCanvas from "./components/FluidCanvas";

export default function Home() {
  return (
    <>
      <DarkModeWrapper>
        <FluidCanvas />

        <Hero />
      </DarkModeWrapper>
    </>
  );
}
