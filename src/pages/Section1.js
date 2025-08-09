import React from 'react'
import Burger from '../Food_Assets/assets/hero/hero-2.png'
import '../styles/Section1Styles.css'; 


function Section1() {
  return (
    
    <div class="Section1 container-fluid">
        <div class="container pt-5">
            <div class="row py-5">
                <div id="one11" class="col-lg-6 col-md-6 col-sm-12 ">
                    <img src={Burger} alt="Burger" className="img-fluid w-100 mt-5" />
                    <div className="price text-center">
                        <h5>Only <br/> <span style={{fontSize:"30px"}}>$69.99</span></h5> 
                    </div>
                </div>
                <div class="content col-lg-6 col-md-6 col-sm-12 text-center d-flex align-items-center justify-content-center flex-column">
                    <h1>
                        <span>New <br/> Burger</span>
                         <br/> with  
                         Onion
                    </h1>
                    <p className="text-center" style={{color:"white"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id dignissimos blanditiis dolor doloribus quo, temporibus delectus nesciunt iusto laborum beatae dolores ex sed reprehenderit aut!</p>
                    <button class="mt-2 glowing-button">ORDER NOW</button>
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default Section1