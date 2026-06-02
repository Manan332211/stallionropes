import React from "react";
import Carousel from "react-bootstrap/Carousel";

const CaresoulsComponent = () => {
  const caresoulArray = [
    {
      image: "/caresouls/Home 1.jpg",
      head: "",
      text: "",
      alt: "Durable nets for commercial and home use - Stallian Ropes"
    },
    {
      image: "/caresouls/Home 2.jpg",
      head: "",
      text: "",
      alt: "Premium ropes collection - Stallian Ropes"
    },
    {
      image: "/caresouls/Home 3.jpg",
      head: "Premium Ropes",
      text: "High-quality ropes for industrial use",
      alt: "Premium ropes collection - Stallian Ropes"
    },
    {
      image: "/caresouls/Home 4.jpg",
      head: "Durable    Nets",
      text: "",
      alt: "Durable nets for commercial and home use - Stallian Ropes"
    },
  ];

  return (
    <div id="home">
      <Carousel interval={2000} fade>
        {caresoulArray.map((item, index) => (
          <Carousel.Item key={index}>
          <img
            className="d-block w-100 carousel-image"
            src={item.image}
            alt={item.alt}
            loading="lazy"
          />
          <Carousel.Caption>
            {item.head && <h3>{item.head}</h3>}
            {item.text && <p>{item.text}</p>}
          </Carousel.Caption>
        </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default CaresoulsComponent;
