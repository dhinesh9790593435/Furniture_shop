import Container from 'react-bootstrap/esm/Container'
import Card from 'react-bootstrap/Card';
import '../assets/style/Blog.css'
import blog1 from '../assets/images/blog1.jpg'
import blog2 from '../assets/images/blog2.jpg'
import blog3 from '../assets/images/blog3.jpg'
import Testimonial from '../pages/Testimonial.jsx'
import Row from 'react-bootstrap/Row';
import {Link} from 'react-router-dom'
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import shoba from '../assets/images/shoba.png'
import dot from '../assets/images/dots-light.svg'
import Footer from './Footer';


const Blog = () => {
  return (
    <div>


<div className="header">
        <Container>
         <Row>

               <div className='home_content_header' style={{background:' #3b5d50'}}>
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
                      <span><CgProfile/></span>
                      <span><FiShoppingCart/></span>
                     
                    </ul>
                  </div>
               </div>


               
                 <div className='home_main'>
                      <div className='home_content'>
                      <h3>Blog</h3>
                      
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
      </Container>
</div>






      <Container>

        
        <div className="blog_card">
           <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog1} />
      <Card.Body>
        <Card.Title>First Time Home Owner Ideas</Card.Title>
        <Card.Text>
          by Kristin Watson on Dec 19, 2021
        </Card.Text>
       
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog2} />
      <Card.Body>
        <Card.Title>How To Keep Your Furniture Clean</Card.Title>
        <Card.Text>
          by Robert Fox on Dec 15, 2021
        </Card.Text>
 
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog3} />
      <Card.Body>
        <Card.Title>Small Space Furniture Apartment Ideas</Card.Title>
        <Card.Text>
         by Kristin Watson on Dec 12, 2021
        </Card.Text>
      
      </Card.Body>
    </Card>
        </div>
      </Container>


      <Container>
        <div className="blog_card">
           <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog1} />
      <Card.Body>
        <Card.Title>First Time Home Owner Ideas</Card.Title>
        <Card.Text>
          by Kristin Watson on Dec 19, 2021
        </Card.Text>
       
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog2} />
      <Card.Body>
        <Card.Title>How To Keep Your Furniture Clean</Card.Title>
        <Card.Text>
          by Robert Fox on Dec 15, 2021
        </Card.Text>
 
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog3} />
      <Card.Body>
        <Card.Title>Small Space Furniture Apartment Ideas</Card.Title>
        <Card.Text>
         by Kristin Watson on Dec 12, 2021
        </Card.Text>
      
      </Card.Body>
    </Card>
        </div>
      </Container>


      <Container>
        <div className="blog_card">
           <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog1} />
      <Card.Body>
        <Card.Title>First Time Home Owner Ideas</Card.Title>
        <Card.Text>
          by Kristin Watson on Dec 19, 2021
        </Card.Text>
       
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog2} />
      <Card.Body>
        <Card.Title>How To Keep Your Furniture Clean</Card.Title>
        <Card.Text>
          by Robert Fox on Dec 15, 2021
        </Card.Text>
 
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={blog3} />
      <Card.Body>
        <Card.Title>Small Space Furniture Apartment Ideas</Card.Title>
        <Card.Text>
         by Kristin Watson on Dec 12, 2021
        </Card.Text>
      
      </Card.Body>
    </Card>
        </div>
      </Container>
 <Testimonial/>

<Footer/>
     
    </div>
  )
}

export default Blog