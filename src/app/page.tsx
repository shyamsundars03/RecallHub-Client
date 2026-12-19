import { HomeMessages } from '@/constants/messages/home.messages';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{HomeMessages.TITLE}</h1>
      <p className="max-w-md text-center text-zinc-600 dark:text-zinc-400">
        {HomeMessages.SUBTITLE}
      </p>
    </main>
  );
}
