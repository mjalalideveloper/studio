import HomeClient from './home-client';
import { ResumeFooter } from '@/components/resume/footer';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <div className="flex-grow">
        <HomeClient />
      </div>
      <ResumeFooter />
    </main>
  );
}
