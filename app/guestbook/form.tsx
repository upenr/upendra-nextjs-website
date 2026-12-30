'use client';

import { useRef } from 'react';
import { saveGuestbookEntry } from '../db/actions';
import { useFormStatus } from 'react-dom';

export default function Form() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      className="relative max-w-[500px]"
      ref={formRef}
      action={async (formData) => {
        await saveGuestbookEntry(formData);
        formRef.current?.reset();
      }}
    >
      <input
        aria-label="Your message"
        placeholder="Your message..."
        name="entry"
        type="text"
        required
        className="mt-1 block w-full rounded-md border border-line bg-transparent py-2 pl-4 pr-20 placeholder:text-muted focus:border-accent"
      />
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="absolute right-1 top-1 flex h-8 w-16 items-center justify-center rounded bg-accent px-2 py-1 font-medium text-bg disabled:opacity-60"
      disabled={pending}
      type="submit"
    >
      Sign
    </button>
  );
}
