import { setSearchedQuery } from '@/redux/jobSlice';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse")

    }
    return (

        <div style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '48px 24px',
            background: 'linear-gradient(135deg, #fff7ed 0%, #ffffff 100%)',
            color: '#111827'
        }}>
            <span style={{
                display: 'inline-block',
                padding: '8px 16px',
                borderRadius: '9999px',
                backgroundColor: '#fff1ed',
                color: '#F83002',
                fontWeight: '700',
                marginBottom: '16px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                fontSize: '0.85rem'
            }}>
                building a job site
            </span>

            <h1 style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: '800',
                lineHeight: 1.2,
                margin: '0 0 16px',
                maxWidth: '700px'
            }}>
                Search, Apply & Get Your Dream Job
            </h1>

            <p style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                color: '#4b5563',
                maxWidth: '700px',
                margin: '0 0 24px'
            }}>
                Discover exciting opportunities, connect with top employers, and take the next step in your career with a faster and smarter job search experience.
            </p>

            <div style={{
                width: '100%',
                maxWidth: '560px',
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '9999px',
                padding: '8px 12px 8px 16px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
            }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Find your dream jobs"
                    style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        padding: '12px 8px',
                        fontSize: '1rem',
                        color: '#111827'
                    }}
                />
                <button onClick={() => searchJobHandler()} style={{
                    border: 'none',
                    backgroundColor: '#F83002',
                    color: '#ffffff',
                    padding: '10px 18px',
                    borderRadius: '9999px',
                    fontWeight: '600',
                    cursor: 'pointer'
                }}>
                    Search
                </button>
            </div>
        </div>
    )
}

export default HeroSection