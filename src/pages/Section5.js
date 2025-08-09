import React from 'react'
import shop from '../Food_Assets/assets/shop/e-shop.png'
import googlestore from '../Food_Assets/assets/shop/googleplay.png'
import playstore from '../Food_Assets/assets/shop/appstore.png'
import { Carousel } from 'react-bootstrap';
import brand1 from '../Food_Assets/assets/brands/brand-11.png';
import brand2 from '../Food_Assets/assets/brands/brand-12.png';
import brand3 from '../Food_Assets/assets/brands/brand-13.png';
import brand4 from '../Food_Assets/assets/brands/brand-14.png';
import brand5 from '../Food_Assets/assets/brands/brand-15.png';
import brand6 from '../Food_Assets/assets/brands/brand-16.png';
import brand7 from '../Food_Assets/assets/brands/brand-17.png';
import brand8 from '../Food_Assets/assets/brands/brand-18.png';

function Section5() {
  return (
 
    <>
        <section className="shop container-fluid" style={{backgroundColor: "#f7ba1d"}}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-12 align-self-center ">
                            <h3 >Download mobile App and</h3>
                            <h1 >save up to 20%</h1>
                            <p>Aliquam a augue suscipit, luctus neque purus ipsum and neque
                                dolor primis libero tempus, blandit varius</p>
                            <div className="pt-3 d-flex align-items-center justify-content-center flex-row gap-2">
                                <img src={playstore} className="img-fluid w-50" alt="" />
                                <img src={googlestore} className="img-fluid w-50" alt="" />
                            </div>
                        </div>
                    <div className="col-lg-6 col-md-6 col-12 ">
                        <img src={shop} className="w-100 img-fluid pt-2" alt="" />
                    </div>
                </div>
            </div>

        </section>
        {/* <section className="brand">
            <div className="container">
                <div className="row">
                     <Carousel>
                            <Carousel.Item>
                                <Carousel.Caption>
                                    <div className="d-flex align-items-center justify-content-center">
                                        <div className="brand_img">
                                            <img src={brand1} alt="brand1" className="img-fluid w-100" style={{width:"200px"}} />
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand2} alt="brand2" className="img-fluid w-100"/>
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand3} alt="brand3" className="img-fluid w-100"/>
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand4} alt="brand4" className="img-fluid w-100"/>
                                        </div>
                                        
                                    </div>
                                </Carousel.Caption>
                            </Carousel.Item>
                            <Carousel.Item>
                                <Carousel.Caption>
                                    <div className="d-flex align-items-center justify-content-center">
                                        <div className="brand_img">
                                            <img src={brand5} alt="brand5" className="img-fluid w-100"/>
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand6} alt="brand6" className="img-fluid w-100"/>
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand7} alt="brand7" className="img-fluid w-100"/>
                                        </div>
                                        <div className="brand_img">
                                            <img src={brand8} alt="brand8" className="img-fluid w-100"/>
                                        </div>
                                        
                                    </div>
                                </Carousel.Caption>
                            </Carousel.Item>
                </Carousel>
                </div>
            </div>
        </section> */}
    
       <div class="brand1">
        <div class="container">
            <div class="row">
                <Carousel controls={false} indicators={false} interval={3000} pause={false}>
                   <Carousel.Item>
                        <div className="brand_row py-4">
                            <div className="brand_img">
                            <img src={brand2} alt="brand2" />
                            </div>
                            <div className="brand_img">
                            <img src={brand3} alt="brand3" />
                            </div>
                            <div className="brand_img">
                            <img src={brand4} alt="brand4" />
                            </div>
                             <div className="brand_img">
                            <img src={brand1} alt="brand1" />
                            </div>
                           
                        </div>
                    </Carousel.Item>
                    
                   <Carousel.Item>
                        <div className="brand_row py-4">
                            <div className="brand_img">
                            <img src={brand6} alt="brand6" />
                            </div>
                             <div className="brand_img">
                            <img src={brand5} alt="brand5" />
                            </div>
                           
                            
                             <div className="brand_img">
                            <img src={brand7} alt="brand7" />
                            </div>
                            <div className="brand_img">
                            <img src={brand8} alt="brand8" />
                            </div>
                           
                        </div>
                    </Carousel.Item>
                    
                    </Carousel>
            </div>
        </div>
       </div>
    </>
  )
}

export default Section5