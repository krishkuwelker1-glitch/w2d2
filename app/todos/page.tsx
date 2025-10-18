// This is a Server Component (no "use client").
type Todo = { id: number; title: string; done: boolean };

// Simulate server-side data fetching (could be DB/API)
async function getTodos(): Promise<Todo[]> {
    // Pretend this hits a DB or external API.
    // Running on the server means it's never exposed to the browser.
    await new Promise(r => setTimeout(r, 200)); // simulate latency
    return [
        { id: 1, title: 'Set up Next.js project', done: true },
        { id: 2, title: 'Build HelloBox client component', done: true },
        { id: 3, title: 'Create /todos server route', done: false },
    ];
}

export default async function TodosPage() {
    const todos = await getTodos();

    return (
        <>
            <h1>Todos</h1>
            <ul style={{ paddingLeft: 18 }}>
                {todos.map(t => (
                    <li key={t.id} style={{ marginBottom: 6 }}>
                        <span style={{ opacity: t.done ? 0.6 : 1 }}>
                            {t.title} {t.done ? '✅' : '⬜️'}
                        </span>
                    </li>
                ))}
            </ul>
            <p style={{ color: '#777', fontSize: 14 }}>
                Rendered on the server. No client JS needed for this list.
            </p>
        </>
    );
}
