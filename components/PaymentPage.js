"use client"
import React, { useEffect } from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useractions'
import { useState } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSession } from 'next-auth/react'

import { useSearchParams } from 'next/navigation'
import { notFound } from "next/navigation"


import { fetchuser } from '@/actions/useractions'
import { fetchpayments } from '@/actions/useractions'
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
  const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" })
  const [currentUser, setcurrentUser] = useState({})
  const [payments, setpayments] = useState([])
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    getData()
  }, [])
  useEffect(() => {
    if (searchParams.get("paymentdone") == "true") {
      toast('Thanks for your donation!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
    router.push(`/${username}`)



  }, [])


  const handleChange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
  }

  const getData = async (params) => {
    let u = await fetchuser(username)
    setcurrentUser(u)
    let dppayments = await fetchpayments(username)
    setpayments(dppayments)

  }

  const pay = async (amount) => {


    // 1. create order on the server
    let order
    try {
      order = await initiate(amount, username, { name: paymentform.name, message: paymentform.message })
    } catch (error) {
      toast.error('Payment could not start. This creator may not have set up Razorpay yet.')
      return
    }

    // 2. settings for the popup
    const options = {
      key: currentUser.razorpayid,
      amount: amount * 100,
      currency: "INR",
      name: "Get Me A Chai",
      description: "Support payment",
      order_id: order.id,
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,

    }

    // 3. open the popup
    const rzp = new window.Razorpay(options)
    rzp.open()
  }



  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick={true}
        pauseOnHover={true}
        draggable
        progress={undefined}
        theme="light" />


      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="cover w-full relative bg-red-50">
        <img className='object-cover w-full h-48 md:h-[350px]' src={currentUser?.coverpic} alt="" />
        <div className='absolute  left-1/2 -translate-x-1/2 border-2 border-white rounded-full w-20 h-20 md:w-32 md:h-32 overflow-hidden ' style={{ bottom: "-40px" }}>
          <img className='w-full h-full object-cover' src={currentUser?.profilepic} alt="" />
        </div>
      </div>
      <div className="info flex flex-col gap-2 justify-center items-center my-16">
        <div className='font-bold text-lg'>
          @{currentUser?.name}
        </div>


        <div className='text-slate-400 text-center'>
          Creating Amazing stuff and sharing it with the world. Support me to keep creating!
        </div>
        <div className='text-slate-400 text-center'>
          {payments.length} Payments . {currentUser?.name} has received ₹{payments.reduce((acc, curr) => acc + curr.amount, 0)} in total
        </div>
        <div className="payment flex flex-col md:flex-row  gap-3 w-[90%] md:w-[80%] mx-auto">
          <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg p-10 text-white">
            <h2 className='text-2xl  font-bold my-5'>Top 10 Supporters</h2>
            {/* show list of all the supporters as a leaderboard */}
            <ul className='mx-5 text-lg flex flex-col gap-3'>
              {payments.length == 0 && <li className='my-2'>No supporters yet</li>}
              {payments.map((payment, index) => {
                return <li className='my-2 ' key={index}> {payment.name} donated <span className='font-bold'>₹{payment.amount}</span> with a message "{payment.message}" </li>
              })}
            </ul>
          </div>

          <div className="makepayment w-full md:w-1/2 bg-slate-500 ">
            <h2 className='text-2xl text-center  font-bold my-5 '>Make Payment</h2>
            <form className='flex flex-col gap-5 mx-5'>
              <input onChange={handleChange} value={paymentform.amount} name="amount" type="text" placeholder='Enter Amount' className='bg-slate-900 rounded-lg p-2 text-white' />


              <input onChange={handleChange} value={paymentform.name} name="name" type="text" placeholder='Enter Name' className='bg-slate-900 rounded-lg p-2 text-white' />
              <input onChange={handleChange} value={paymentform.message} name="message" type="text" placeholder='Enter Message' className='bg-slate-900 rounded-lg p-2 text-white' />
              <button onClick={() => pay(paymentform.amount)} type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 disabled:bg-slate-600 disabled:from-purple-100" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length < 1}>Donate</button>


            </form>
            {/* Or choose from these amounts */}
            <div className="amounts flex gap-3 my-5 mx-5">
              <button className='bg-slate-900 rounded-lg p-2  text-white' onClick={() => pay(10)}>Pay ₹10</button>
              <button className='bg-slate-900 rounded-lg p-2 text-white' onClick={() => pay(20)}>Pay ₹20</button>
              <button className='bg-slate-900 rounded-lg p-2 text-white' onClick={() => pay(50)}>Pay ₹50</button>
              <button className='bg-slate-900 rounded-lg p-2 text-white' onClick={() => pay(100)}>Pay ₹100</button>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default PaymentPage
