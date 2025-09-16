import Slider from "./component/carousel";
import Explore from "./sections/explore";
import Navbar from "./component/navbar";
import Classics from "./sections/classics";

export default function Home(){
  return(
    <div>
      <Navbar />
      <Slider />
      <Explore />
      <Classics />
    </div>
  ) 
}