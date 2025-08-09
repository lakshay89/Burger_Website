import React from 'react'
import Image1 from '../Food_Assets/assets/menu/burger-11.jpg'
import Image2 from '../Food_Assets/assets/menu/burger-12.jpg'
import Image3 from '../Food_Assets/assets/menu/burger-13.jpg'
import Image4 from '../Food_Assets/assets/menu/burger-14.jpg'
import Image5 from '../Food_Assets/assets/menu/burger-15.jpg'
import Image6 from '../Food_Assets/assets/menu/burger-16.jpg'
import Image7 from '../Food_Assets/assets/menu/burger-17.jpg'
import Image8 from '../Food_Assets/assets/menu/burger-18.jpg'
import Cards from './Cards'
import { Link } from 'react-router-dom'


// Mock Data Cards
const mockData = [
  {
    id: "0001",
    image: Image1,
    title: "Crispy Chicken",
    paragraph: "Chicken breast, chilli sauce, tomatoes, pickles, coleslaw",
    rating: 5,
    price: 99.15,
  },
  {
    id: "0002",
    image: Image2,
    title: "Ultimate Bacon",
    paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
    rating: 4.5,
    price: 99.32,
  },
  {
    id: "0003",
    image: Image3,
    title: "Black Sheep",
    paragraph: "American cheese, tomato relish, avocado, lettuce, red onion",
    rating: 4,
    price: 69.15,
  },
  {
    id: "0004",
    image: Image4,
    title: "Vegan Burger",
    paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
    rating: 3.5,
    price: 99.25,
  },
  {
    id: "0005",
    image: Image5,
    title: "Double Burger",
    paragraph: "2 patties, cheddar cheese, mustard, pickles, tomatoes",
    rating: 3.0,
    price: 59.25,
  },
  {
    id: "0006",
    image: Image6,
    title: "Turkey Burger",
    paragraph: "Turkey, cheddar cheese, onion, lettuce, tomatoes, pickles",
    rating: 3,
    price: 79.18,
  },
  {
    id: "0007",
    image: Image7,
    title: "Smokey House",
    paragraph: "patty, cheddar cheese, onion, lettuce, tomatoes, pickles",
    rating: 2.5,
    price: 99.19,
  },
  {
    id: "0008",
    image: Image8,
    title: "Classic Burger",
    paragraph: "cheddar cheese, ketchup, mustard, pickles, onion",
    rating: 2.0,
    price: 89.12,
  },
  // Add more mock data objects as needed
];

const renderRatingIcons = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        if(rating > 0.5){
            stars.push(<i key={i} className="bi bi-star-fill"></i>);
            rating--;
        }else if (rating > 0 && rating <1){
            stars.push(<i key={"half"} className="bi bi-star-half"></i>);
            rating--;
        }
        else{
            stars.push(<i key={`empty${i}`} className="bi bi-star"></i>);
        }
        
    }
    return stars;
};

function Section3() {
    
  return (
    <>
    <div className="section3">
        <div className="container text-center py-5">
            <div className="row text-center">
                <div className="col-lg-12 col-md-12 col-sm-12 text-center">
                    <h2 className="card-title" style={{color:"#e3000e"}}>OUR CRAZY BURGER</h2>
                    <p className="card-text">Porta semper lacus cursus, feugiat primis ultrice a ligula risus
                    orci congue and metus integer primis in integer metus</p>
                </div>
            </div>
            <div className="row text-center">
                {mockData.map((cardData ,index)=> (
                    < Cards
                        key={index}
                        image={cardData.image}
                        rating={cardData.rating}
                        title={cardData.title}
                        paragraph={cardData.paragraph}
                        price={cardData.price}
                        renderRatingIcons={renderRatingIcons}
                    />
                ))}
            </div>
            <div className="adds row d-flex align-items-center justify-content-center text-center gap-3">
                <div className="col-lg-4 col-md-4 col-sm-12 d-flex align-items-center justify-content-end p-5 rounded-4">
                    <div className="content">
                        <h3>GET YOUR FREE</h3>
                        <h5>CHESSE FRIES</h5>
                        <Link to="/" className="btn" >Learn more</Link>

                    </div>
                </div>
                <div className="col-lg-7 col-md-8 col-sm-12 d-flex align-items-center justify-content-end p-5 rounded-4">
                    <div className="content">
                        <h3>GET YOUR FREE</h3>
                        <h5>CHESSE FRIES</h5>
                        <Link to="/" className="btn" >Learn more</Link>

                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
)
}

export default Section3