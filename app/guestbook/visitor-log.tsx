import { auth } from 'app/auth';
import { getGuestbookEntries } from 'app/db/queries';
import { SignIn, SignOut } from './buttons';
import { Suspense } from 'react';
import Form from './form';

/** The visitor log: sign-in, comment form and the list of entries. */
export function VisitorLog() {
  return (
    <Suspense>
      <GuestbookForm />
      <GuestbookEntries />
    </Suspense>
  );
}

async function GuestbookForm() {
  let session = await auth();

  return session?.user ? (
    <>
      <Form />
      <SignOut />
    </>
  ) : (
    <SignIn />
  );
}

async function GuestbookEntries() {
  let entries = await getGuestbookEntries();

  if (entries.length === 0) {
    return null;
  }

  return entries.map((entry) => (
    <div key={entry.id} className="mb-4 flex flex-col space-y-1">
      <div className="w-full break-words text-sm">
        <span className="mr-1 text-muted">{entry.created_by}:</span>
        {entry.body}
      </div>
    </div>
  ));
}
