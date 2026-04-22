import Image from "next/image";
import Slider from "./components/ui/Slider";
import Categories from "./components/ui/Categories";

export default function Home() {
  return (
    <div>
      <Slider/>
      <Categories/>
    </div>
  );
}
