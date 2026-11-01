import React from 'react'
import './DescriptionBox.css'
export const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
       <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews(122)</div>

       </div>
       <div className="descriptionbox-description">
        <p>This is a platform that facilitates buying and selling of products or services
            over the internet serves as a virtual marketplace where businesses and individual showcase thier 
            products,interact with customers,and conduct transactions without the need for a physical presence.
        </p>
       </div>
    </div>
  )
}
