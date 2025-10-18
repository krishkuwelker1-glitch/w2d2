import HelloBox from '@/components/HelloBox';

export default function HomePage() {
  // This is a Server Component by default.
  // It can pass props (plain serializable values) down to Client Components.
  return (
    <>
      <h1 style={{ marginTop: 0 }}>Home</h1>
      <p style={{ color: '#555' }}>
        Server Components render on the server. Client Components handle interactions.
      </p>
      <HelloBox name="Krish" /> {/* Passing a prop to a Client Component */}
    </>
  );
}
