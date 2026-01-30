import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/Home.css';
import '../assets/style/card.css';
import Row from 'react-bootstrap/Row';
import Container from "react-bootstrap/esm/Container";
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from 'react-router-dom';
import { CardBody, CardContainer, CardItem } from "../components/3d-card";
import Footer from '../components/Footer';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {useDispatch} from 'react-redux'
import { addToCart } from '../redux_shopping/Shopping';
import { useSelector } from "react-redux";




const ProductCard = ({ item }) => {


const dispatch = useDispatch()



  return (

    <CardContainer className="inter-var cards" style = {{width:'500px'}}>
      <CardBody className="bg-gray-50 relative group/card w-auto sm:w-[30rem] rounded-xl p-6">

        <CardItem translateZ="100" className="w-full mt-4">
          <img
            style={{width:'300px'}}
            src={item.image}
            className="h-60 w-full object-cover rounded-xl"
            alt={item.name}
          />
        </CardItem>

        <div className="flex justify-between items-center mt-10">
          <CardItem>
            {item.name} <br />
            <span>${item.price}</span>
          </CardItem>


          <CardItem
          onClick={() => dispatch(addToCart(item))}
          style={{postion:'relative',left : '20px'}}
            translateZ={20}
            as="button"
            className="card_inside_btn px-4 py-2 rounded-xl text-white text-xs font-bold">
            Add to cart
          </CardItem>
        </div>

      </CardBody>
    </CardContainer>
  );
};


const Shop = () => {

  const [data, setData] = useState([]);
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:4000/products");
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <div className='header' style={{ height: '450px' }}>

        <Container>
          <Row>

            {/* Header */}
            <div className='home_content_header'>
              <div className='col-lg-6 logo'>
                <h3>Furni <span>.</span></h3>
              </div>

              <div className='col-lg-6 links'>
                <ul>
                  <li><Link to='/home'>Home</Link></li>
                  <li><Link to='/shop'>Shop</Link></li>
                  <li><Link to='/about'>About</Link></li>
                  <li><Link to='/services'>Services</Link></li>
                  <li><Link to='/blog'>Blog</Link></li>
                  <li><Link to='/contact'>Contact</Link></li>
                  <span><CgProfile /></span>

                 <span>
  <Link to="/processcheck" style={{ position: "relative",color:'white' }}>
    <FiShoppingCart />

    <span className="shoping-card">
      {cartItems.length}
    </span>
  </Link>
</span>
                 
                </ul>
              </div>
            </div>

            {/* Title */}
            <div className='home_main'>
              <div className='home_content'>
                <h3>Shop</h3>
              </div>
            </div>

          </Row>

          {/* ✅ Cards Section (Row-ku 4 cards) */}
          <div
            className="threedcard"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginTop: "200px"
            }}
          >
            {data.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>

          {/* Footer */}
          <Footer />

        </Container>
      </div>
    </div>
  );
};

export default Shop;
