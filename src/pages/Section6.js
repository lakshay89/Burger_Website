import React from "react";
import { Carousel } from "react-bootstrap";
import author1 from "../Food_Assets/assets/blog/review-author-1.jpg";
import author2 from "../Food_Assets/assets/blog/review-author-2.jpg";
import author3 from "../Food_Assets/assets/blog/review-author-3.jpg";

function Section6() {
  return (
    <section className="blog">
      <div className="container">
        <Carousel controls indicators={false} interval={3000}>
          <Carousel.Item>
            <div className="testimonial-content">
              <img src={author1} alt="Author1" />
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                reprehenderit commodi nesciunt voluptates iure!
              </p>
              <div className="star">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
              </div>
              <h5>Author1</h5>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="testimonial-content">
              <img src={author2} alt="Author2" />
              <p>
                Doloremque consequatur similique provident expedita, veniam
                sapiente fugit recusandae!
              </p>
              <div className="star">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-half"></i>
                <i className="bi bi-star"></i>
              </div>
              <h5>Author2</h5>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="testimonial-content">
              <img src={author3} alt="Author3" />
              <p>
                Facilis quos, dolorum fugiat deserunt odit perferendis, vitae
                alias ipsa pariatur.
              </p>
              <div className="star">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star"></i>
                <i className="bi bi-star"></i>
              </div>
              <h5>Author3</h5>
            </div>
          </Carousel.Item>
        </Carousel>
      </div>
    </section>
  );
}

export default Section6;
