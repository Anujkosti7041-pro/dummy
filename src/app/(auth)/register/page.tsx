"use client";

import { useState, useTransition } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();  
    setError(null);

    startTransition(async () => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, fullName }),
        });

        if (!res.ok) {
          const data = await res.json();
          setError(data.message ?? 'Registration failed. Please try again.');
          return;
        }

        window.location.href = '/dashboard';
      } catch {
        setError('Something went wrong. Please try again.');
      }
    });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #F5F0E8 0%, #EEECE8 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'DM Sans, system-ui, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '500px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: '28px',
            fontWeight: '700',
            color: '#1A1A18',
            marginBottom: '8px'
          }}>
            Create Admin Account
          </h1>
          <p style={{ color: '#6B6B68', fontSize: '16px' }}>
            Register for the Lomash Wood admin panel
          </p>
        </div>

        {error && (
          <div style={{
            padding: '12px 16px',
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '8px',
            color: '#DC2626',
            fontSize: '14px',
            marginBottom: '16px'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#1A1A18' }}>
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              disabled={isPending}
              required
              style={{
                padding: '12px 16px',
                border: '1.5px solid #E8E6E1',
                borderRadius: '8px',
                fontSize: '15px',
                fontFamily: 'DM Sans, system-ui, sans-serif',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#1A1A18' }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@lomashwood.co.uk"
              disabled={isPending}
              required
              style={{
                padding: '12px 16px',
                border: '1.5px solid #E8E6E1',
                borderRadius: '8px',
                fontSize: '15px',
                fontFamily: 'DM Sans, system-ui, sans-serif',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#1A1A18' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••••••"
              disabled={isPending}
              required
              style={{
                padding: '12px 16px',
                border: '1.5px solid #E8E6E1',
                borderRadius: '8px',
                fontSize: '15px',
                fontFamily: 'DM Sans, system-ui, sans-serif',
                outline: 'none'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            style={{
              padding: '16px',
              background: isPending ? '#6B6B68' : '#1A1A18',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isPending ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {isPending ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#6B6B68' }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: '#8B6914', textDecoration: 'none', fontWeight: '500' }}>
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
}