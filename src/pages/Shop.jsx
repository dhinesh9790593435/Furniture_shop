import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/Home.css'
import Row from 'react-bootstrap/Row';
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import {Link} from 'react-router-dom'
import { CardBody, CardContainer, CardItem } from "../components/3d-card";
import '../assets/style/Home.css'
import Container from "react-bootstrap/esm/Container";
import '../assets/style/card.css'
import img1 from '../assets/images/shoba1.png'
import img2 from '../assets/images/shoba2.png'
import img3 from '../assets/images/shoba3.png'
import Footer from '../components/Footer';

const Shop = () => {
  return (
    <div>
         <div className='header' style={{height:'450px'}}>
         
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
                      <h3>Shop</h3>
                      
                    </div>
     
                 </div>
               
            </Row>


            {/* cards */}



           <div className="threedcard" style={{display:'flex',justifyContent:'space-between',marginTop:'200px'}}>
             <div  >
                
                <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6   ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img1}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                     <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img2}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                           Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                    <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>



              <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>


           </div>


            <div className="threedcard" style={{display:'flex',justifyContent:'space-between'}}>
             <div  >
                
                <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6   ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img1}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                     <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img2}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                           Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                    <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>



              <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>


           </div>



            <div className="threedcard" style={{display:'flex',justifyContent:'space-between'}}>
             <div  >
                
                <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6   ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img1}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                     <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img2}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className="card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                           Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                      </div>
                
                
                    <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>



              <div>
                           <CardContainer className="inter-var cards">
                      <CardBody
                        className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]  dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6  ">
                       
                        <CardItem translateZ="100" className="w-full mt-4">
                          <img
                            src={img3}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                            alt="thumbnail" />
                        </CardItem>
                        <div className="flex justify-between items-center mt-20">
                          <CardItem>
                            Nordic Chair
                          </CardItem>
                          <CardItem
                            translateZ={20}
                            as="button"
                            className=" card_inside_btn px-4 py-2 rounded-xl  dark:bg-white dark:text-black text-white text-xs font-bold">
                            Buy Now
                          </CardItem>
                        </div>
                      </CardBody>
                    </CardContainer>
                
                   
            </div>


           </div>

    {/* footer */}

    
           <Footer/>

         </Container>

      </div>
    </div>
  )
}

export default Shop