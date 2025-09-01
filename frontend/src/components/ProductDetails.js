import React, { Component } from "react";
import "../styles/productDetails.css";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { CiRedo } from "react-icons/ci";
import { RiErrorWarningLine } from "react-icons/ri";
const images = [
  "https://i.postimg.cc/fW7f33vs/imagehoney.png",
  "https://i.postimg.cc/ydg3Zx4K/58ba0e08b79f094a810ba8be738fe894f88476a2.png",
  "https://i.postimg.cc/253Vsy5W/cec78d557ced4a60a13cf1970145ab31c50a91f5.png",
  "https://i.postimg.cc/43MmsGKS/89125da6a431c8638008df0699a0659969008765.jpg",
  "https://i.postimg.cc/vBVDmKfH/fa92b02e035d7f44a3b6c424e8d30e41f82a30ce.png",
  "https://i.postimg.cc/7PSf8pqK/5083dbf10b1310f93fb627c024ace1751e4e1dff.png",
  "https://i.postimg.cc/CxrKs04x/fe5dbfcfe027ae1e7e36e7d174edd37c3ca0b9d0.png",
  "https://i.postimg.cc/5tZNDmTc/d625e2acb74e9990ead5626314b86c7ace643f33.png",

];

class ProductDetails extends Component {
  state = {
    showInfo: false,
    currentImageIndex: 0,
    quantity: 1,
  };

  toggleInfo = () => {
    this.setState({ showInfo: !this.state.showInfo });
  };

  handleNext = () => {
    this.setState((prevState) => ({
      currentImageIndex: (prevState.currentImageIndex + 1) % images.length,
    }));
  };

  handlePrev = () => {
    this.setState((prevState) => ({
      currentImageIndex:
        (prevState.currentImageIndex - 1 + images.length) % images.length,
    }));
  };

  handleThumbnailClick = (index) => {
    this.setState({ currentImageIndex: index });
  };
  
  // Method for incrementing quantity
  handleIncrement = () => {
    this.setState((prevState) => ({ quantity: prevState.quantity + 1 }));
  };
  
  // Method for decrementing quantity
  handleDecrement = () => {
    this.setState((prevState) => ({
      quantity: prevState.quantity > 1 ? prevState.quantity - 1 : 1,
    }));
  };

  render() {
    const { showInfo, currentImageIndex, quantity } = this.state;
    const isMobile = window.innerWidth <= 768;

    return (
      <div className="product-section">
        {/* Images Section */}
        <div className="product-media-container">
          <div className="main-image-block">
            {isMobile && <IoIosArrowBack onClick={this.handlePrev} className="carousel-btn prev" />}
            <img
              src={images[currentImageIndex]}
              alt="Manuka Honey"
              className="product-image"
            />
            <div className="next-btn" onClick={this.handleNext}>
              <IoIosArrowForward />
            </div>
          </div>
          <div className="image-gallery-thumbnails">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index}`}
                className={`thumbnail-image ${
                  index === currentImageIndex ? "active" : ""
                }`}
                onClick={() => this.handleThumbnailClick(index)}
              />
            ))}
          </div>
        </div>
        
        {/* Product Details Section */}
        <div className="product-info-block">
          {/* Existing Product Info */}
          <div className="product-info">
            <h2 className="title">Manuka Honey</h2>
            <p className="umf">
              UMF <sup>TM</sup> 24+ <br />
              MGO 1122+
            </p>
            <button onClick={this.toggleInfo} className="info-btn">
              <RiErrorWarningLine /> What is UMF and MGO?
            </button>
            <p className="description">
              For those times in life when quality comes first. This pure UMF{" "}
              <sup>TM</sup> 24+ Manuka Honey is powerfully active, sourced from
              wild and rugged locations around Aotearoa New Zealand and great
              for almost all uses. It has a full, delicious flavour and your
              body will love you for it.
            </p>
            <div className="cert-row">
              <img src="https://i.postimg.cc/VNPxFr2R/091bee2154df16d16ed70217774440bf225f2900.png" alt="cert1" />
              <img src="https://i.postimg.cc/C1m9Yv5P/783e7711502694fd9e1b70bbd66f02804411f849.png" alt="cert2" />
              <img src="https://i.postimg.cc/T2NB4HZh/b70a6f585ec0a964285e98003337d6ec3752867c.png" alt="cert3" />
              <img src="https://i.postimg.cc/jSP9CqCJ/8c97517d9ebbd3a76cb0f638e2c795fd65e3a277.png" alt="cert4" />
              <img src="https://i.postimg.cc/9fBntxdm/2c2fd2a45d55be2cd951d8759843038f01211cd5.png" alt="cert5" />
              <img src="https://i.postimg.cc/XNPD8BCC/4988d44823061da38da9b65e1479dcdbc959917d.png" alt="cert6" />
            </div>
          </div>
          <p>SIZE (SELECT ONE)</p>
          <p>Varient: 125g | 4.4oz </p>
          <div className="product-images-row">
            <img src="https://i.postimg.cc/bv1KNHdf/8d93649b099c59282802fa91e97511eef4488f59.png" alt="Honey 2" className="small-product-img" />
            <img src="https://i.postimg.cc/1tH2DmpW/200507dc6ca527981f47be16abbf956084e04dbd.png" alt="Honey 3" className="small-product-img" />
            <img src="https://i.postimg.cc/wxwnvBxM/d07b7562a11ef9ede254e5ffddc9a19e57a99608-1.png" alt="Honey 4" className="small-product-img" />
            <img src="https://i.postimg.cc/mr35GL6b/7de1f09601655c832d5893519fdcced0e555d0c4.png" alt="Honey 5" className="small-product-img" />
            <img src="https://i.postimg.cc/SQ1t4tVz/f429565081532e5175a5f130ddd6ae84d203fb8c.png" alt="Honey 6" className="small-product-img" />
            <img src="https://i.postimg.cc/qvym8Br8/58c66a54fbac705a9aec08ed66696b0281f25e4a.png" alt="Honey 7" className="small-product-img" />
            <img src="https://i.postimg.cc/QCFmVhSK/9e1262aea547565b6267d2ade6938b34433af5bb.png" alt="Honey 8" className="small-product-img" />
          </div>

          <hr className="divider" />
          
          {/* Payment Options Section */}
          <div className="payment-options">
            <h4 className="section-title">PAYMENT OPTIONS (SELECT ONE)</h4>
            <div className="payment-buttons">
              <button className="payment-btn active">
                One-time purchase
                <br />
                $99.00 USD
              </button>
              <button className="payment-btn">
                Subscribe & save
                <br />
                25% off | $74.25 USD
              </button>
            </div>
            <div className="help-text">
              <CiRedo />
              <p>What is a Subscription?</p>
            </div>
          </div>
          
          <hr className="divider" />
          
          {/* Quantity and Add to Cart */}
          <div className="quantity-add-cart">
            <h4 className="section-title">SELECT QUANTITY</h4>
            <div className="quantity-controls">
              <div className="quantity-counter">
                <button onClick={this.handleDecrement}>-</button>
                <span>{quantity}</span>
                <button onClick={this.handleIncrement}>+</button>
              </div>
              <button className="add-to-cart-btn">ADD TO CART</button>
            </div>
          </div>
          
          <hr className="divider" />
          
          {/* Beauty Bundle */}
          <div className="beauty-bundle">
            <div className="bundle-header">
              <div className="bundle-title">Beauty Bundle</div>
              <IoIosArrowForward className="bundle-arrow" />
            </div>
            <div className="bundle-content">
              <div className="bundle-item">
                <img src="https://i.postimg.cc/fW7f33vs/imagehoney.png" alt="Honey" />
                <p>UMF 28+ 250g</p>
              </div>
              <span className="plus">+</span>
              <div className="bundle-item">
                <img src="https://i.postimg.cc/g0Yh95t4/spoon.jpg" alt="Spoon" />
                <p>Vincaden Spoon</p>
              </div>
              <div className="bundle-details">
                <p>Buy with bundle: $48.00 USD</p>
                <span className="save-text">Save 10%</span>
                <button className="add-bundle-btn">ADD BUNDLE TO CART</button>
              </div>
            </div>
            <p className="bundle-rewards">ColourLab members earn up to <span className="highlight-text">56 reward points</span> when buy this item. Sign up or log in</p>
          </div>
          
          <hr className="divider" />

          {/* Delivery & Afterpay */}
          <div className="delivery-afterpay-row">
            <div className="delivery-section">
              <h4 className="section-title">DELIVERY</h4>
              <p className="delivery-info">FREE DELIVERY ON ORDERS OVER $50</p>
            </div>
            <div className="delivery-section">
              <h4 className="section-title">ESTIMATED DELIVERY DATE</h4>
              <p className="delivery-info">Jun 3 - Jun 10</p>
            </div>
            </div>
            <hr/>
            <div className="afterpay-section">
              <h4 className="section-title">AFTERPAY</h4>
              <p className="afterpay-info">or 4 interest-free payments of $18.57 with <img src="https://i.postimg.cc/xT8W52Jc/afterpay.png" alt="Afterpay" className="afterpay-logo" /></p>
            </div>

          <hr/>
          
          {/* UMF Scale and Taste Profile */}
          <div className="ratings-taste-profile-section">
            <div className="ratings-section">
              <h4 className="section-title">UMF SCALE</h4>
              <div className="scale-container">
                <div className="scale-line umf-line"></div>
                <div className="scale-labels">
                  <span>UMF™ 10+</span>
                  <span>UMF™ 15+</span>
                  <span>UMF™ 20+</span>
                  <span>UMF™ 24+</span>
                  <span>UMF™ 26+</span>
                  <span>UMF™ 28+</span>
                  <span>UMF™ 30+</span>
                </div>
              </div>
            </div>
            </div>

            
            {/* Added Taste Profile section */}
            <div className="taste-profile">
              <h4 className="section-title">TASTE PROFILE</h4>
              <div className="taste-bar-container">
                <div className="taste-bar"></div>
                <div className="taste-marker"></div>
              </div>
              <div className="taste-labels">
                <span>Clean & Intense</span>
                <span>Bold & Intense</span>
              </div>
            </div>
          
          <hr className="divider" />

        </div>

        {/* Info Modal */}
        {showInfo && (
          <div className="modal-overlay">
            <div className="modal-card">
              <button onClick={this.toggleInfo} className="close-btn">
                Close
              </button>
              <div className="modal-blocks">
                <div className="info-card">
                  <p>
                    <strong>UMF</strong> is the strength and purity rating of Manuka honey.
                  </p>
                  <div className="scale-row">
                    <span className="scale-num num1">10+</span>
                    <span className="scale-num num2">15+</span>
                    <span className="scale-num num3">20+</span>
                    <span className="scale-num num4">24+</span>
                    <span className="scale-num num5">26+</span>
                    <span className="scale-num num6">28+</span>
                    <span className="scale-num num7">30+</span>
                  </div>
                  <div className="scale-line umf-line"></div>
                  <p className="scale-text">
                    The higher the number, the greater the potency and rarity of Manuka honey.
                  </p>
                </div>
                <div className="info-card">
                  <p>
                    <strong>MGO</strong> is the key natural compound that gives Manuka honey its special antibacterial strength.
                  </p>
                  <div className="scale-row">
                    <span className="scale-num num1">263+</span>
                    <span className="scale-num num2">514+</span>
                    <span className="scale-num num3">829+</span>
                    <span className="scale-num num4">1122+</span>
                    <span className="scale-num num5">1282+</span>
                    <span className="scale-num num6">1450+</span>
                    <span className="scale-num num7">1620+</span>
                  </div>
                  <div className="scale-line mgo-line"></div>
                  <p className="scale-text">
                    The higher the number, the higher the antibacterial properties in the honey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default ProductDetails;