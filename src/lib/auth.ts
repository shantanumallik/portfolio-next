import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = process.env.ADMIN_USERNAME;
        const pass = process.env.ADMIN_PASSWORD;
        if (
          credentials?.username === user &&
          credentials?.password === pass
        ) {
          return { id: "1", name: "Admin", email: "admin@portfolio.local" };
        }
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/admin/login" },
});
