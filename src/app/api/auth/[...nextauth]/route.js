import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";


const apiURL='https://dummyjson.com/auth/login'

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    
    CredentialsProvider({
    name: 'Credentials',
    credentials: {
      username: { label: "Username", type: "text" },
      password: { label: "Password", type: "password" }
      },
    
   
    
     async authorize(credentials) {
    if (credentials.username === "guest") {
      return {
        id: "guest",
        username: "Guest User",
        email: "guest@example.com",
        accessToken: "guest-token",
      };
    }

    const res = await fetch(apiURL, {
      method: 'POST',
      body: JSON.stringify(credentials),
      headers: { "Content-Type": "application/json" },
    });

    const user = await res.json();
    if (res.ok && user) return user;
    return null;
  },
})

  ],
  
 
 callbacks: {
   async jwt({ token, user, account }) {
    if (account) {
      token.accessToken = account.access_token;
     }
     
    
  if (user?.accessToken) {
    token.accessToken = user.accessToken;
    const isGuest=user?.id === "guest"
    token.exp = Math.floor(Date.now() / 1000) + (isGuest ? 60 * 60 : 7 * 24 * 60 * 60); // 1h or 7d
  }
    if (user) {
      token.user = {
        id: user.id,
        name: user.username,
        email: user.email,
        image: user.image,
      };
     }
  
    return token;
  },
  async session({ session, token }) {
    session.user = token.user;
    session.accessToken = token.accessToken;
    session.expiresAt = token.exp 
    return session;
  },
},

  secret: process.env.NEXT_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
