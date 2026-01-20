import Table from 'react-bootstrap/Table';
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import '../assets/style/Home.css'
import Row from 'react-bootstrap/Row';
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import {Link} from 'react-router-dom'
import Footer from '../components/Footer';

const ProductOrder = () => {


    const productList = [
        {
            id : 1,
            name : "chair",
            img : "url",
            total : 100,
        }
    ]

  return (
    <div>
              <div className='header' style={{height:'400px'}}>
         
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
                      <h3>Cart</h3>
                    </div>

                    
                 </div>
               
            </Row>
         </Container>

      </div>

   {/* Table */}
<Container>
    

            <Table striped>
      <thead>
        <tr>
          <th>Image</th>
          <th>Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th>Buy Now</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Mark</td>
          <td>Otto</td>
          <td>@mdo</td>
           <td>@fat</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Jacob</td>
          <td>Thornton</td>
          <td>@fat</td>
           <td>@fat</td>
        </tr>
        <tr>
          <td>3</td>
          <td colSpan={2}>Larry the Bird</td>
          <td>@twitter</td>
           <td>@fat</td>
        </tr>

        <tr>
          <td>3</td>
          <td colSpan={2}>Larry the Bird</td>
          <td>@twitter</td>
           <td>@fat</td>
        </tr>
      </tbody>
    </Table>
</Container>


{/* footer */}

<Footer/>
    </div>
  )
}

export default ProductOrder