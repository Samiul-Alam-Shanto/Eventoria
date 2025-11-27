import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const res = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/login`,
            {
              email: credentials.email,
              password: credentials.password,
            }
          );

          if (res.data) {
            return res.data;
          }
          return null;
        } catch (error) {
          throw new Error(error.response?.data?.message || "Login failed");
        }
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "google") {
        try {
          await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
            name: user.name,
            email: user.email,
            photoURL: user.image,
            password: "google-oauth-secure",
          });
        } catch (error) {
          if (error.response && error.response.status === 400) {
            return true;
          }
          console.error("Google Sync Error:", error.message);
          return true;
        }
      }
      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user._id;
        token.email = user.email;
        token.picture = user.photoURL || user.image;
      }
      return token;
    },

    async session({ session, token }) {
      session.user.email = token.email;
      session.user.image = token.picture;
      if (token.id) {
        session.user.id = token.id;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
