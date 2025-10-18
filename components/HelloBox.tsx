'use client';

import { useState } from 'react';

type HelloBoxProps = {
    name?: string;
};

export default function HelloBox({ name = 'friend' }: HelloBoxProps) {
    const [count, setCount] = useState(0);

    return (
        <section style={{ border: '1px solid #ddd', padding: 16, borderRadius: 12 }}>
            <h2 style={{ marginTop: 0 }}>Hello, {name} 👋</h2>
            <p>Welcome to your Next.js app. This box is a <b>Client Component</b>.</p>
            <button onClick={() => setCount(c => c + 1)}>
                Clicked {count} {count === 1 ? 'time' : 'times'}
            </button>
        </section>
    );
}
