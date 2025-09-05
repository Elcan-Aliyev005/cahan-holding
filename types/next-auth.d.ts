declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role: string
      fin: string
      isQazi: boolean
      hasDisability: boolean
      hasSocialAid: boolean
    }
  }

  interface User {
    role: string
    fin: string
    isQazi: boolean
    hasDisability: boolean
    hasSocialAid: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string
    fin: string
    isQazi: boolean
    hasDisability: boolean
    hasSocialAid: boolean
  }
}
