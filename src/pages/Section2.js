import React from 'react'
import { Link } from 'react-router-dom'
import Pizza from '../Food_Assets/assets/about/pizza.png'
import Salad from '../Food_Assets/assets/about/salad.png'
import Delivery from '../Food_Assets/assets/about/delivery-bike.png'


// Mock Data Cards
const mockData = [
  {
    image: Pizza,
    title: "Original",
    paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
  },
  {
    image: Salad,
    title: "Qualty Foods",
    paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
  },
  {
    image: Delivery,
    title: "Fastest Delivery",
    paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
  },
  // Add more mock data objects as needed
];

function Section2() {
  return (
    <>
    <section class="about">
        <div class="container">
            <div class="row text-center ">
                <div className="col-lg-12 col-md-12 col-sm-12 text-center">
                <h2 className="card-title" style={{color:"#e3000e"}}>The burger tastes better <br/> when you eat it with your family</h2>
                <p className="card-text">Porta semper lacus cursus, feugiat primis ultrice a ligula risus
                auctor an tempus feugiat dolor lacinia cubilia curae integer
                orci congue and metus integer primis in integer metus</p>
                <Link to="/" className="btn order_now btn_red w-25">Explore Full Menu </Link>
                </div>
            </div>
        </div>
    </section>
    <section className="about_wrapper">
        <div className="container">
            <div className="row justify-content-center">
                    {mockData.map((item,index) => (
                        
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card h-100 text-center d-flex align-items-center justify-content-center pt-4">
                                <img src={item.image} className="w-25" alt="" />
                                <div className="card-body">
                                    <h5 className="card-title1" style={{color:"#e3000e"}}>{item.title}</h5>
                                    <p className="card-text1">{item.paragraph}</p>
                                    <Link to="/" className="btn btn_red">Read More</Link>
                            </div>
                        </div>
                        </div>
                    ))}

            </div>
        </div>
    </section>
    </>
)
}

export default Section2