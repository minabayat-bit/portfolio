import Image from "next/image";
import Header from "./UI/Headers";
import Portfolio from "./UI/Portfolio";
import MySkills from "./UI/MySkills";
import About from "./UI/About";

export default function Home() {
  return (
    <div className="">
    
     <Portfolio />
     <MySkills />
     <About />
    </div>
  );
}
