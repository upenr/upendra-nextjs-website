'use client';

import { signIn, signOut } from 'next-auth/react';

export function SignOut() {
  return (
    <button className="mb-6 mt-3 text-xs text-muted hover:text-fg" onClick={() => signOut()}>
      Sign out
    </button>
  );
}

export function SignIn() {
  return (
    <button
      className="mb-8 inline-flex items-center rounded border border-line px-3 py-2 text-sm leading-4 transition-colors hover:border-accent"
      onClick={() => signIn('github')}
    >
      <img
        alt=""
        src="/github-logo.svg"
        width="20"
        height="20"
        className="dark:invert"
      />
      <div className="ml-3">Sign in with GitHub</div>
    </button>
  );
}
