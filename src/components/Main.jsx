import React from 'react'
import './main.css'
function Main() {
  return (
    <div>
     <main className='container'>
        <section className='hero'>
            <div className="text">
                <h1>Dive into Delights <br /> Of Delectable <span>Food</span></h1>
                <p>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
            <button className='btn'>Order Now</button>
            <a href="https://youtu.be/Nbo4qT-OrRc?si=fXnH6DxUbKcS48kV" target="_blank" className="watch-video-link">
    <span className="btn2">Watch Video <i class="fa-solid fa-play"></i></span>
</a>
          </div>
          <div className="card3">
              <img src="public/Intersect.png" alt="ro" />
          </div>
        </section>
      
     <section className='customer'>
      <p>Customer Favorites</p>
      <h1>Popular Categories</h1>
      <div className="ota">
        <div className="card">
          <img src="public/pngwing 4.png"alt="" />
          <div className="text2">
          <h3>Main Dish</h3>
           <span>(86 dishes)</span>
          </div>
        </div>
        <div className="card">
          <img src="public/pngwing 6.png" alt="" />
          <div className="text2">
          <h3>Main Dish</h3>
           <span>(86 dishes)</span>
          </div>
        </div>
        <div className="card">
          <img src="public/pngwing 3.png" alt="" />
          <div className="text2">
          <h3>Main Dish</h3>
           <span>(86 dishes)</span>
          </div>
        </div>
        <div className="card">
          <img src="public/pngwing 7.png" alt="" />
          <div className="text2">
          <h3>Main Dish</h3>
           <span>(86 dishes)</span>
          </div>
        </div>
      </div>
     </section>

<section className='Special'>
  <div className="r">
  <p>Special Dishes</p>
  <h1>Standout Dishes <br /> From Our Menu</h1>
  </div>
  <div className="ota2">
    <div className="card2">
     <img src="public/Fattoush salad.png" alt="" />
     <div className="text3">
      <p>⭐ 4.9</p>
      <h3>Fattoush salad</h3>
      <p>Description of the item</p>
      <h4><span>$</span>24.00</h4>
     </div>
    </div>
    <div className="card2">
     <img src="public/Vegetable salad.png" alt="" />
     <div className="text3">
      <p>⭐ 4.6</p>
      <h3>Vegetable salad</h3>
      <p>Description of the item</p>
      <h4><span>$</span>26.00</h4>
     </div>
    </div>
    <div className="card2">
     <img src="public/Egg salad.png" alt="" />
     <div className="text3">
      <p>⭐ 4.5</p>
      <h3>Egg vegi salad</h3>
      <p>Description of the item</p>
      <h4><span>$</span>23.00</h4>
     </div>
    </div>
  </div>
</section>
<section className='about'>
<img src="public/pngwing 2.png" alt="" />
<div className="text3">
  <h3>Testimonials</h3>
  <h1>What Our Customers <br /> Say About Us</h1>
  <p>“I had the pleasure of dining at Foodi last night, and <br /> I'm still raving about the experience! The attention to <br /> detail in presentation and service was impeccable”</p>
</div>
</section>



<section class="our">
  <div class="ota4">
    <div className="text3">
    <h4>OUR STORY & SERVICES</h4>
    <h2>Our Culinary Journey <br /> And Services</h2>
    <p>
      Rooted in passion, we curate unforgettable dining <br /> experiences and offer
      exceptional services, <br />blending culinary artistry with warm hospitality.
    </p>
    <button className='btn3'>Explore</button>
    </div>
  </div>

  <div class="ota5">
    <div class="card4 ">
      <img src="public/fi-rr-salad.png" alt="" />
      <h4>CATERING</h4>
      <p>Delight your guests with our flavors and presentation</p>
    </div>
    <div class="card4">
      <img src="public/fi-rr-time-fast.png" alt="" />
      <h4>FAST DELIVERY</h4>
      <p>We deliver your order promptly to your door</p>
    </div>
    <div class="card4">
      <img src="public/fi-rr-shopping-cart-check.png" alt="" />
      <h4>ONLINE ORDERING</h4>
      <p>Explore menu & order with ease using our Online Ordering</p>
    </div>
    <div class="card4">
      <img src="public/fi-rr-gift.png" alt="" />
      <h4>GIFT CARDS</h4>
      <p>Give the gift of exceptional dining with Foodi Gift Cards</p>
    </div>
  </div>
</section>
     </main>
    </div>
  )
}

export default Main
