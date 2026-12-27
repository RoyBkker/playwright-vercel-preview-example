export default function Home() {
  return (
    <main>
      <h1>Playwright on a Vercel preview</h1>
      <p>
        Built from commit{" "}
        <code data-testid="commit">
          {process.env.VERCEL_GIT_COMMIT_SHA || "local"}
        </code>
      </p>
    </main>
  );
}
