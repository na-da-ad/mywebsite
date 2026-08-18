import { useState, useEffect } from "react";
import './Section.css';

const Section = () => {
  const images = [
    "/img/img1.jfif",
    "/img/img2.jfif",
    "/img/img3.jfif",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <img src={images[index]} alt="slider" />
    </div>
  );
}


export default Section;