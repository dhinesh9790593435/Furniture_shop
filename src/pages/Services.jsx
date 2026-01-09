import React from 'react'
import shoba from '../assets/images/shoba.png'
import dot from '../assets/images/dots-light.svg'
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import {Link} from 'react-router-dom'
import '../assets/style/Home.css'
import Row from 'react-bootstrap/Row';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/Home.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import bag from '../assets/images/bag.svg'
import truck from '../assets/images/truck.svg'
import support from '../assets/images/support.svg'
import returns from '../assets/images/return.svg'
import Cards from '../pages/Card'
import Testimonial from './Testimonial'
import Footer from '../components/Footer';

const Services = () => {
  return (
    <div>
      <div className='header'>
         
             {/* Home content */}

         <Container>
            <Row>

               <div className='home_content_header'>
                  <div className='col-lg-6 logo'>
                    <h3>Furni <span>.</span></h3>
                  </div>

                  <div className='col-lg-6 links'>
                    <ul>
                      <li><Link to='/'>Home</Link></li>
                      <li><Link to='/shop'>Shop</Link></li>
                      <li><Link to='/about'>About</Link></li>
                      <li><Link to='/services'>Services</Link></li>
                      <li><Link to='/blog'>Blog</Link></li>
                      <li><Link to='/contact'>Contact</Link></li>
                      <span><CgProfile/></span>
                      <span><FiShoppingCart/></span>
                    </ul>
                  </div>
               </div>


               
                 <div className='home_main'>
                      <div className='home_content'>
                      <h3>Services</h3>
                      
                      <p className='mt-5'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet 
                        <br></br>velit. Aliquam  vulputate velit imperdiet dolor tempor tristique.</p>
                      <div className='mt-4'>
                        <button className='home_content_div_button1'>Shop Now</button>
                        <button className='home_content_div_button2'>Explore</button>
                      </div>
                    </div>

                    <div className='home_content_image'>
                      <img src={shoba} alt="" />
                      <img src={dot} alt="" />
                    </div>
                 </div>
               
            </Row>

            <div style={{display:'flex',justifyContent:'space-evenly'}}>
              <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>


            </div>

            <div className='mt-5' style={{display:'flex',justifyContent:'space-evenly'}}>
              <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                              
                            </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={truck} />
                            <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Fast & Free Shipping</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate
                                </Card.Text>
                              
                            </Card.Body>
            </Card>


            </div>

            <Cards/>
            <Testimonial/>
            <Footer/>
         </Container>

      </div>

    </div>
  )
}

export default Services