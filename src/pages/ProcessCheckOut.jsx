import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import '../assets/style/Home.css'
import '../assets/style/process.css'
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import {Link} from 'react-router-dom'
import Footer from '../components/Footer'
import { increment,decrement,remove } from '../redux_shopping/Shopping';



const ProcessCheckOut = () => {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()

    const totalAmount = items.reduce((total, item) => {
  return total + item.price * item.quantity;
},0);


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
                      <h3>Process Checkout</h3>
                    </div>
                 </div>
               
            </Row>
         </Container>

      </div>

 {/* table */}


{items.length === 0 ? (
  <p style={{textAlign:'center',marginTop:'40px',fontSize:'24px'}}>No items in cart !</p>
) : (
  <Container style={{paddingBottom:'110px'}}>
    <Table  className='mt-5 process_table' striped bordered hover size="sm">
    <thead>
      <tr>
        <th>S.No</th>
        <th>Image</th>
        <th>Product Name</th>
        <th>Price</th>
        <th>Quantity</th>
         <th>Total</th>
        <th>Remove</th>
      </tr>
    </thead>

    <tbody>
      {items.map((item, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>
            <img style={{width:'80px',height:'80px'}} src={item.image} alt={item.name} width="50" />
          </td>
          <td>{item.name}</td>
          <td>{item.price}</td>
         <td >
  <button onClick={() => dispatch(increment(item.id))}>+</button>
  <p className="m-0">{item.quantity}</p>
  <button onClick={() => dispatch(decrement(item.id))}>-</button>
</td>

          <td>${item.total}</td>
          <td><button style={{fontSize:'20px'}} onClick={() => dispatch(remove(item.id))}>x</button></td>
        </tr>
      ))}
    </tbody>
  </Table>


    {/* coupon */}


    <div className="coupon_section " style={{display:'flex'}}>
      <div className="coupon col-lg-6">
        <button className='mt-5'  ><Link style={{color:'white',textDecoration:'none'}} to='/shop'>Continue Shopping</Link></button>
        <h1 className='mt-5'>Coupon</h1>
        <p>Enter your coupon code if you have one.</p>
        <div className="coupon_code">
               <input type="text" placeholder='Coupon Code' />
               <button>Apply Coupon</button>
        </div>
      </div>
      <div className="cart_total col-lg-6">
        <div className="card_total_table">
          <h2 className='mt-5'>Cart Totals</h2>

          <div className="subtotal mt-5">
            <p >Subtotal :</p>
            <p>${totalAmount}</p>
          </div>
          <div className="subtotal mt-3">
            <p >Tax :</p>
            <p>$20</p>
          </div>

          <div className="total mt-3">
            <p>Total :</p>
            <p> ${totalAmount + 20}</p>
          </div>

          <button className='mt-4' ><Link style={{color:'white',textDecoration:'none'}} to='/checkout'>Process to Checkout</Link></button>

        </div>
      </div>
    </div>


  </Container>
)}


{/* footer */}



<Footer/>
    
    </div>
  )
}

export default ProcessCheckOut