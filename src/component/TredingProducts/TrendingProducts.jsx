import React, { use } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function TrendingProducts() {
  const products = [
    { id: 1, image: "./tshirt/tshir1.webp" },
    { id: 2, image: "./tshirt/tshir1.webp" },
    { id: 3, image: "./tshirt/tshir1.webp" },
    { id: 4, image: "/tshirt/tshir1.webp" },
    { id: 5, image: "/tshirt/tshir1.webp" },
    { id: 6, image: "/tshirt/tshir1.webp" },
  ];
  const [slidebar, setslidebar]=useState(null)

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="container my-5" style={{maxHeight:"100px", width:"1000px"}}>
      <h2 className="mb-4 fw-bold">🔥 Trending Products</h2>
      <Slider {...settings}>
        {products.map((item) => (
          <div key={item.id} className="px-2">
            <div className="card text-center overflow-hidden"
            onMouseEnter={()=>setslidebar(item.id)}
            onMouseLeave={()=>setslidebar(null)}
            >
              <img
                src={item.image}
                alt="course"
                className="card-img-top"
                style={{ height: "100px", objectFit:"cover", width: "100%" }}
              />
              <div style={{display:slidebar==item.id?"flex":"none"}} >
                 <button className="btn btn-light " >Explore</button>
                <button className="btn btn-danger" >Buy</button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <style jsx>{`
        .card-img-overlay {
        //   background-color: rgba(0, 0, 0, 0.5);
          opacity: 0;
          transition: opacity 0.3s;
          display: flex;
          justify-content: center;
        //   align-items: center;
          flex-direction: column;
        //   display:flex;
        }
        .card:hover .card-img-overlay {
          opacity: 1;
        }
        .slick-prev,
        .slick-next {
          z-index: 10;
          top: 35%;
        }
      `}</style>
    </div>
  );
}

export default TrendingProducts;
