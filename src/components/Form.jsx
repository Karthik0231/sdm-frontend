
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setProducts] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("Data added")
            fetchData()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setProducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            background: '#f1f5f9',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif',
            boxSizing: 'border-box'
        }}>

            <div style={{
                maxWidth: '1100px',
                margin: 'auto'
            }}>

                {/* Header */}
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{
                        fontSize: '30px',
                        color: '#0f172a',
                        margin: '0 0 8px'
                    }}>
                        Product Management
                    </h1>

                    <p style={{
                        color: '#64748b',
                        margin: 0,
                        fontSize: '15px'
                    }}>
                        Add and manage your products in one place.
                    </p>
                </div>

                {/* Form Section */}
                <div style={{
                    background: '#ffffff',
                    padding: '30px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    marginBottom: '35px',
                    maxWidth: '550px',
                    boxSizing: 'border-box'
                }}>

                    <h2 style={{
                        fontSize: '20px',
                        color: '#1e293b',
                        marginTop: 0,
                        marginBottom: '25px'
                    }}>
                        Add New Product
                    </h2>

                    <div style={{ marginBottom: '18px' }}>
                        <label style={labelStyle}>Product Name</label>
                        <input
                            style={inputStyle}
                            type="text"
                            placeholder="Enter product name"
                            name="pname"
                            onChange={handleChange}
                            value={data.pname}
                        />
                    </div>

                    <div style={{ marginBottom: '18px' }}>
                        <label style={labelStyle}>Product Price</label>
                        <input
                            style={inputStyle}
                            type="number"
                            placeholder="Enter product price"
                            name="pprice"
                            onChange={handleChange}
                            value={data.pprice}
                        />
                    </div>

                    <div style={{ marginBottom: '22px' }}>
                        <label style={labelStyle}>Product Image URL</label>
                        <input
                            style={inputStyle}
                            type="text"
                            placeholder="Paste image URL"
                            name="pimage"
                            onChange={handleChange}
                            value={data.pimage}
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        style={{
                            width: '100%',
                            padding: '13px',
                            background: '#2563eb',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '7px',
                            fontSize: '15px',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        + Add Product
                    </button>

                </div>

                {/* Products Section */}
                <div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '20px'
                    }}>
                        <h2 style={{
                            fontSize: '22px',
                            color: '#0f172a',
                            margin: 0
                        }}>
                            All Products
                        </h2>

                        <span style={{
                            background: '#dbeafe',
                            color: '#1d4ed8',
                            padding: '7px 13px',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: 'bold'
                        }}>
                            {products.length} Products
                        </span>
                    </div>

                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '20px'
                    }}>
                        {products.map((prod, idx) => (
                            <Card
                                key={idx}
                                image={prod.pimage}
                                name={prod.pname}
                                price={prod.pprice}
                                pid={prod._id}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </div>
    )
}

const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: '8px'
}

const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #cbd5e1',
    borderRadius: '7px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    background: '#f8fafc',
    color: '#0f172a'
}
