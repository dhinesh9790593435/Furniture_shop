import React,{useEffect,useState} from 'react'
import {useSelector} from 'react-redux'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import '../assets/style/Home.css'
import '../assets/style/Process.css'
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import { CgProfile } from "react-icons/cg";
import { FiShoppingCart } from "react-icons/fi";
import {Link} from 'react-router-dom'
import Footer from '../components/Footer'
import '../assets/style/Checkout.css'

const Checkout = () => {

  const items = useSelector((state) => state.cart.items)

  const totalAmount = items.reduce(
    (total,item) => total + item.price * item.quantity,0
  )

  /* ================= FORM STATE ================= */
  const [billing,setBilling] = useState({
    country:'',
    firstName:'',
    lastName:'',
    company:'',
    address1:'',
    address2:'',
    email:'',
    phone:''
  })

  const [error,setError] = useState('')

  const handleChange = (e) => {
    setBilling({...billing,[e.target.name]:e.target.value})
  }

  /* ================= VALIDATION ================= */
  const validateForm = () => {
    if(
      !billing.country ||
      !billing.firstName ||
      !billing.lastName ||
      !billing.address1 ||
      !billing.email ||
      !billing.phone
    ){
      setError('All required fields must be filled')
      return false
    }
    if(!billing.email.includes('@')){
      setError('Invalid email')
      return false
    }
    setError('')
    return true
  }

  /* ================= PLACE ORDER ================= */
  const placeOrderData = async (e) => {
    e.preventDefault()

    if(!validateForm()) return

    const products = items.map(item => ({
      productName: item.name,
      quantity: item.quantity,
      total: item.price * item.quantity
    }))

    const orderData = {
      billingDetails: billing,
      products,
      cartTotal: totalAmount,
      orderTotal: totalAmount + 20
    }

    try{
      await axios.post('http://localhost:5000/place-order',orderData)
      alert('Order placed successfully ✅')
    }catch(err){
      alert('Order failed ❌')
    }
  }

  return (
    <div>

{/* ================= HEADER ================= */}
<div className='header' style={{height:'400px'}}>
<Container>
<Row>
<div className='home_content_header'>
<div className='col-lg-6 logo'><h3>Furni <span>.</span></h3></div>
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
<div className='home_content'><h3>Checkout</h3></div>
</div>
</Row>
</Container>
</div>

{/* ================= BILLING SECTION ================= */}
<div className="billing_section">
<Container style={{display:'flex',gap:'30px'}}>

{/* -------- Billing Form -------- */}
<div className="col-lg-6">
<h2 className='pt-5'>Billing details</h2>

<form onSubmit={placeOrderData} className='bill_form mt-3'>
<label>Country *</label>
<input name="country" onChange={handleChange} />

<div className="first_last">
<div>
<label>First Name *</label>
<input name="firstName" onChange={handleChange} />
</div>
<div>
<label>Last Name *</label>
<input name="lastName" onChange={handleChange} />
</div>
</div>

<label>Company</label>
<input name="company" onChange={handleChange} />

<label>Address *</label>
<input name="address1" onChange={handleChange} />
<input name="address2" onChange={handleChange} />

<label>Email *</label>
<input name="email" onChange={handleChange} />

<label>Phone *</label>
<input name="phone" onChange={handleChange} />

{error && <p style={{color:'red'}}>{error}</p>}


<button type='submit' className='place_order' >
Place Order
</button>
</form>
</div>

{/* -------- Order Details -------- */}
<div className="col-lg-6">
<h2 className='pt-5'>Your Order</h2>

<form className='bill_form mt-3'>
<Table striped bordered hover>
<thead>
<tr>
<th>#</th>
<th>Product</th>
<th>Qty</th>
<th>Total</th>
</tr>
</thead>
<tbody>
{items.map((item,i)=>(
<tr key={i}>
<td>{i+1}</td>
<td>{item.name}</td>
<td>{item.quantity}</td>
<td>{item.price * item.quantity}</td>
</tr>
))}
</tbody>
</Table>

<div className='checkout_total'>
<p>Cart subtotal : ${totalAmount}</p>
<p>Order total : ${totalAmount ? totalAmount + 20 : 0}</p>


</div>
</form>
</div>

</Container>
</div>

<Footer/>
</div>
)
}

export default Checkout
