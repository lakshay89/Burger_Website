import React from 'react'
import { Link } from 'react-router-dom'

function Cards({image,rating,title,paragraph,price,renderRatingIcons}) {
  return (<>
    


        <div className="card12 col-md-3 mb-5 " >
            <img src={image} className="card-img-top" alt="..." />
            <div className="card-body d-flex flex-column align-items-start justify-content-between">
                <div className="d-flex align-items-center justify-content-between w-100 pt-3">

                    <h5 className="item_rating">{renderRatingIcons(rating)}</h5>
                    <div className="wishlist">
                        <i class="bi bi-suit-heart"></i>
                    </div>
                </div>
                    
                <h5 className="card-title fs-3" style={{color:"#e3000e"}}>{title}</h5>

                <p className="card-text fs-0 w-100 p-0" style={{textAlign:"left"}}>{paragraph}</p>
                
                <div className="d-flex align-items-center justify-content-between w-100">
                    <div className="menu_price">
                        <h5 className="mb-0"> ${price}</h5>
                    </div>
                    <div className="add_to_cart">
                        <Link to='/'>
                        
                        <i class="bi bi-bag me-2"></i>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
        
    </>
)
}

export default Cards