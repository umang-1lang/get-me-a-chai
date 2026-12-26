import NextAuth from 'next-auth'
// import AppleProvider from 'next-auth/providers/apple'
// import FacebookProvider from 'next-auth/providers/facebook'
// import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from 'next-auth/providers/github'
import mongoose, { connect } from 'mongoose'
import User from '@/models/User'
import Payment from '@/models/Payment'
import connectDB from '@/db/connectDB'


export const authoptions = {
    providers: [
        // OAuth authentication providers...
        // AppleProvider({
        //     clientId: process.env.APPLE_ID,
        //     clientSecret: process.env.APPLE_SECRET
        // }),
        // FacebookProvider({
        //     clientId: process.env.FACEBOOK_ID,
        //     clientSecret: process.env.FACEBOOK_SECRET
        // }),
        // GoogleProvider({
        //     clientId: process.env.GOOGLE_ID,
        //     clientSecret: process.env.GOOGLE_SECRET
        // }),
        // // Passwordless / email sign in
        // EmailProvider({
        //     server: process.env.MAIL_SERVER,
        //     from: 'NextAuth.js <no-reply@example.com>'
        // }),
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET
        })
    ],
    
callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    const isAllowedToSignIn = true
   if(account.provider === "github") {
          await connectDB()
       
        
        // check if the user already exists in the database
        const existingUser = await User.findOne({ email: user.email })
        if(!existingUser){
            // create a new user in the database
            const newUser = new User({
                name: user.name || profile.login,
                email: user.email,
                username: profile.login.toLowerCase(),
                profilepic: user.image,
                coverpic: "",
            })
            await newUser.save()
            user.name = newUser.name

        }
        else{
            user.name = existingUser.name
        }
        return true
        
   }
  
},
async session({ session, token, user }) {
await connectDB()
const dbUser = await User.findOne({ email: session.user.email })
session.user.name=dbUser.username
return session
},
}

}

const handler = NextAuth(authoptions)

export { handler as GET, handler as POST }

