import React from 'react'
import Header from '../components/Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import dots_yellow from '../assets/images/dots-yellow.svg'
import why_choose from '../assets/images/why-choose-us-img.jpg'
import Card from 'react-bootstrap/Card';
import bag from '../assets/images/bag.svg'
import truck from '../assets/images/truck.svg'
import support from '../assets/images/support.svg'
import returns from '../assets/images/return.svg'
import Team from './Team';
import Testimonial from '../pages/Testimonial.jsx'
import Footer from '../components/Footer.jsx';

const About = () => {
  return (
    <div>
      <Header/>
      

        <Container>
                <Row  style={{marginTop:'100px'}}>
            <div className='col-lg-6 why_choose_content mt-5'>
                <h2>Why Choose Us</h2>
                <p>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</p>

                <div class="parent mt-5">
                    <div class="div1"> 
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
                    <div class="div2"> 
                        <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={bag} />
                             <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Easy to Shop</Card.Title>
                                <Card.Text>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                                
                            </Card.Body>
                        </Card>
                    </div>
                    <div class="div3">
                        <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={support} />
                             <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>Hassle Free Returns</Card.Title>
                                <Card.Text id='card_para'>
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                               
                            </Card.Body>
                        </Card>
                    </div>
                    <div class="div4">
                        <Card style={{ width: '18rem' }}>
                            <Card.Img id='card_img' variant="top" src={returns} />
                             <div className='card_circle'></div>
                            <Card.Body>
                                <Card.Title>24/7 Support</Card.Title>
                                <Card.Text>
                               Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.
                                </Card.Text>
                                
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>

            <div className='col-lg-6'>
                 
                <img style={{marginLeft:'50px'}} src={dots_yellow}></img>
                <img className='why_choose_big_img' src={why_choose}></img>
            </div>
        </Row>

        <Team/>
        <Testimonial/>
        <Footer/>
        </Container>

    </div>
  )
}

export default About