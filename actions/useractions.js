"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connectDB"
import User from "@/models/User"
import PaymentPage from "@/components/PaymentPage"
import { getServerSession } from "next-auth"
import { authoptions } from "@/app/api/auth/[...nextauth]/route"



export const initiate = async (amount, to_username, paymentform) => {
    await connectDB()
    const user = await User.findOne({ username: to_username })
    if (!user?.razorpayid || !user?.razorpaysecret) {
        throw new Error("User does not have Razorpay credentials")
    }
    var instance = new Razorpay({
        key_id: user.razorpayid,
        key_secret: user.razorpaysecret
    })


    let options = {
        amount: Math.round(Number(amount) * 100),
        currency: "INR",

    }
    let x = await instance.orders.create(options)


    // create a payment object which shows pending payment in the database
    await Payment.create({
        oid: x.id, name: paymentform.name || "Anonymous",
        to_user: to_username, message: paymentform.message,
        amount: amount
    })
    return x


}

export const fetchuser = async (username) => {
    await connectDB()
    let user = await User.findOne({ username: username }).select("-razorpaysecret -email")
    
    if (!user) return null
    return JSON.parse(JSON.stringify(user))
}

export const fetchpayments = async (username) => {
    await connectDB()
    // find all payments sorted by decreasing order of amount and only return the payments which are done and flatten objectids
    let payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean()
    return JSON.parse(JSON.stringify(payments))
}
export const fetchprofile = async () => {
    const session = await getServerSession(authoptions)
    if (!session) {
        return null
    }
    await connectDB()
    const user = await User.findOne({ email: session.user.email })
    return JSON.parse(JSON.stringify(user))
}

export const updateProfile = async (data) => {
    await connectDB()
    const session = await getServerSession(authoptions)
    if (!session) {
        throw new Error("Not logged in")
    }
    const current = await User.findOne({ email: session.user.email })

    // only these fields can be changed from the form
    const allowed = ["name", "username", "profilepic", "coverpic", "razorpayid", "razorpaysecret"]
    const ndata = {}
    for (const key of allowed) {
        if (typeof data[key] === "string" && data[key] !== "") ndata[key] = data[key]
    }

    if (ndata.username && ndata.username !== current.username) {
        const taken = await User.findOne({ username: ndata.username })
        if (taken) {
            return { success: false, message: "Username is already taken" }
        }
        await Payment.updateMany({ to_user: current.username },
            { $set: { to_user: ndata.username } })
    }

    // always update the logged in user, never an email sent by the browser
    await User.updateOne({ _id: current._id }, { $set: ndata })
    return { success: true }
}
