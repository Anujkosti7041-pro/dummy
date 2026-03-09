"use client";
import Link from "next/link";

export default function HomePage() {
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
        padding: '60px 40px',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        width: '100%',
        maxWidth: '500px'
      }}>
        <h1 style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '36px',
          fontWeight: '700',
          color: '#1A1A18',
          marginBottom: '16px'
        }}>
          Lomash Wood
        </h1>
        
        <p style={{
          color: '#6B6B68',
          fontSize: '18px',
          marginBottom: '40px',
          lineHeight: '1.5'
        }}>
          Admin Panel Management System
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <Link
            href="/login"
            style={{
              display: 'block',
              padding: '16px 32px',
              background: '#1A1A18',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.2s',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Sign In to Admin Panel
          </Link>

          <Link
            href="/register"
            style={{
              display: 'block',
              padding: '16px 32px',
              background: 'white',
              color: '#1A1A18',
              textDecoration: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              border: '2px solid #E8E6E1',
              transition: 'all 0.2s',
              cursor: 'pointer'
            }}
          >
            Create New Admin Account
          </Link>
        </div>

        <p style={{
          color: '#6B6B68',
          fontSize: '14px',
          marginTop: '32px'
        }}>
          Welcome to Lomash Wood Admin Dashboard
        </p>
      </div>
    </div>
  );
}
