import { Fade, PageTitle } from '../components/ui';
import { VisitorLog } from './visitor-log';

export const metadata = {
  title: 'Visitor Log',
  description: 'Sign the visitor log and share feedback.',
};

export default function GuestbookPage() {
  return (
    <>
      <Fade>
        <PageTitle>Visitor Log</PageTitle>
      </Fade>
      <Fade delay={150} className="mt-12">
        <p className="mb-6">Sign in and enter a comment!</p>
        <VisitorLog />
      </Fade>
    </>
  );
}
