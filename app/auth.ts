import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const {
  handlers: { GET, POST },
  auth,
} = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.OAUTH_CLIENT_KEY as string,
      clientSecret: process.env.OAUTH_CLIENT_SECRET as string,
      // GitHub now returns an `iss` parameter on the callback, and this
      // version of Auth.js rejects it unless the issuer is declared.
      issuer: 'https://github.com/login/oauth',
    }),
  ],
  pages: {
    signIn: '/sign-in'
  },
  debug: true,
});
