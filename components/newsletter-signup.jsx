'use client';

import { useState } from 'react';
import { Alert } from './alert';

export function NewsletterSignup() {
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        try {
            setStatus('pending');
            setError(null);
            const myForm = event.target;
            const formData = new FormData(myForm);
            const res = await fetch('/__forms.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            if (res.status === 200) {
                setStatus('ok');
                myForm.reset();
            } else {
                setStatus('error');
                setError(`${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    if (status === 'ok') {
        return (
            <div className="w-full max-w-md">
                <Alert type="success">
                    <span className="font-semibold">Welcome aboard!</span> Check your inbox for your first stock pick.
                </Alert>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md">
            <form name="newsletter" onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-3">
                <input type="hidden" name="form-name" value="newsletter" />
                <input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="input flex-1"
                />
                <button className="btn whitespace-nowrap" type="submit" disabled={status === 'pending'}>
                    {status === 'pending' ? 'Subscribing...' : 'Get Free Picks'}
                </button>
            </form>
            {status === 'error' && <Alert type="error" className="mt-3">{error}</Alert>}
        </div>
    );
}
