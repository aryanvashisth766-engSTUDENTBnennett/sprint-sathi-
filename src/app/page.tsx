export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to SprintSathi
        </h1>
        <p className="text-xl text-center text-gray-600">
          AI-powered productivity and sprint management app that helps students, developers, 
          and teams organize tasks, set priorities, track deadlines, and monitor progress.
        </p>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Vercel Web Analytics is now configured and ready to track your app usage.
          </p>
        </div>
      </div>
    </main>
  );
}
