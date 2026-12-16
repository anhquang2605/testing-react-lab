
'use client';

import { useState } from 'react';

export default function BrowserDialogs() {
    const [message, setMessage] = useState('');

    const showAlert = () => {
        alert('This is an alert message!');
    };

    const showConfirm = () => {
        const result = confirm('Are you sure you want to continue?');

        if (result) {
            setMessage('You confirmed the action.');
        } else {
            setMessage('You cancelled the action.');
        }
    };

    const showPrompt = () => {
        const name = prompt('What is your name?');

        if (name) {
            setMessage(`Hello, ${name}!`);
        } else {
            setMessage('No name was provided.');
        }
    };

    return (
        <main>
            <h1>Browser Dialogs</h1>

            <button onClick={showAlert}>
                Show Alert
            </button>

            <button onClick={showConfirm}>
                Show Confirm
            </button>

            <button onClick={showPrompt}>
                Show Prompt
            </button>

            {message && <p role="status">{message}</p>}
        </main>
    );
}
