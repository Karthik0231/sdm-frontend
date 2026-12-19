
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={{
            width: '260px',
            background: '#ffffff',
            borderRadius: '14px',
            overflow: 'hidden',
            border: '1px solid #e2e8f0',
            boxShadow: '0 5px 20px rgba(15,23,42,0.06)',
            fontFamily: 'Arial, sans-serif',
            transition: 'all 0.3s ease',
            position: 'relative'
        }}>

            {/* Image Section */}
            <div style={{
                height: '210px',
                background: '#f1f5f9',
                padding: '15px',
                position: 'relative',
                boxSizing: 'border-box'
            }}>

                <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: '#dcfce7',
                    color: '#15803d',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    padding: '6px 10px',
                    borderRadius: '4px',
                    letterSpacing: '1px'
                }}>
                    PRODUCT
                </span>

                <img
                    src={image}
                    alt={name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        mixBlendMode: 'multiply'
                    }}
                />
            </div>

            {/* Product Details */}
            <div style={{
                padding: '18px'
            }}>

                <p style={{
                    color: '#94a3b8',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    letterSpacing: '1.5px',
                    margin: '0 0 8px'
                }}>
                    AVAILABLE PRODUCT
                </p>

                <h3 style={{
                    fontSize: '17px',
                    color: '#0f172a',
                    fontWeight: '700',
                    margin: '0 0 15px',
                    minHeight: '40px',
                    lineHeight: '1.4',
                    overflow: 'hidden'
                }}>
                    {name}
                </h3>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: '15px'
                }}>

                    <div>
                        <p style={{
                            fontSize: '11px',
                            color: '#94a3b8',
                            margin: '0 0 5px'
                        }}>
                            PRICE
                        </p>

                        <h2 style={{
                            fontSize: '22px',
                            color: '#0f172a',
                            margin: 0,
                            fontWeight: '800'
                        }}>
                            ₹{price}
                        </h2>
                    </div>

                    <button
                        onClick={() => handleDelete(pid)}
                        style={{
                            background: '#fff1f2',
                            color: '#e11d48',
                            border: '1px solid #fecdd3',
                            padding: '10px 14px',
                            borderRadius: '7px',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        <span style={{ fontSize: '15px' }}>⌫</span>
                        Delete
                    </button>

                </div>

            </div>

            {/* Bottom Accent */}
            <div style={{
                height: '3px',
                background: '#2563eb'
            }} />

        </div>
    )
}
