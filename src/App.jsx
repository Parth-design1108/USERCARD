import './App.css'
import Usercard from './components/Usercard';
import myImage from "./assets/ME2.png";
import veerImage from "./assets/Veer.png";
import shubhamImage from "./assets/Shubham.jpg";
import sparshImage from "./assets/Sparsh.png";
function App() {
  return (
    <div className="container">
      <Usercard name="CHINMAY" info="I’m Chinmay, an 18-year-old from Mumbai pursuing a diploma in computer engineering. I’m passionate about technology, design, and coding, and I enjoy creating digital projects that mix creativity with problem-solving. Alongside academics, I’m exploring freelancing in Canva design and writing, aiming to become financially independent. Outside of tech, I’m a football enthusiast, still learning but excited to grow into a pro." imagePath={myImage} />
      <Usercard name="VEER" info="Chinmay ka bhai" imagePath={veerImage} />
      <Usercard name="SHUBHAM" info="Chinmay ka bhai" imagePath={shubhamImage} />
      <Usercard name="SPARSH" info="Chinmay ka real bhai" imagePath={sparshImage} />
    </div>
  )
}

export default App
