import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDB";
import Razorpay from "razorpay";
import User from "@/models/User";

export async function POST(req) {
    await connectDB()
    const body = await req.formData();
    const data = Object.fromEntries(body)


    // check if razorpayorderorderid is present on the server
    let p = await Payment.findOne({ oid: data.razorpay_order_id })
    if(!p){
        return NextResponse.json({ error: "Invalid Order ID" }, 
            { status: 400 })
    }
    // verify the payment
    const user = await User.findOne({ username: p.to_user })

    let xx = validatePaymentVerification({"order_id": data.razorpay_order_id, 
        "payment_id": data.razorpay_payment_id },
         data.razorpay_signature, user.razorpaysecret)

    if(xx){
        // update the payment status
        const updatedPayment =
         await Payment.findOneAndUpdate({ oid: data.razorpay_order_id }, 
            { done: true, updatedAt: Date.now() },{new: true})
            return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${p.to_user}?paymentdone=true`, 303)
      
    } else {
        return NextResponse.json({ error: "Invalid Payment Signature" }, 
            { status: 400 })
    }
}