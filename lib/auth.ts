import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "./prisma"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        fin: { label: "FIN", type: "text" },
        password: { label: "Şifrə", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.fin || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { fin: credentials.fin },
        })

        if (!user) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.passwordHash)

        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: `${user.firstName} ${user.lastName}`,
          role: user.role,
          fin: user.fin,
          isQazi: user.isQazi,
          hasDisability: user.hasDisability,
          hasSocialAid: user.hasSocialAid,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.fin = user.fin
        token.isQazi = user.isQazi
        token.hasDisability = user.hasDisability
        token.hasSocialAid = user.hasSocialAid
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as string
        session.user.fin = token.fin as string
        session.user.isQazi = token.isQazi as boolean
        session.user.hasDisability = token.hasDisability as boolean
        session.user.hasSocialAid = token.hasSocialAid as boolean
      }
      return session
    },
  },
  pages: {
    signIn: "/giris",
  },
}
