import React, { useState } from 'react'

function ThemeToggle() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    }
    const themestyle = {
        backgroundColor: isDarkMode ? '#333' : '#fff',
        color: isDarkMode ? '#fff' : '#333',
        minHeight: '100vh',
        padding: '20px'
    };
    const buttonStyle = {
        padding: '10px',
        backgroundColor: isDarkMode ? '#666' : '#0000ff',
        color: '#fff',
        border: 'none',
        borderRadius: '2px',
        cursor: 'pointer'
    }
  return (
    <div style={themestyle}>
        <h2>{isDarkMode ? "Dark Mode" : "Light Mode"}</h2>
        <button style={buttonStyle} onClick={toggleTheme}>Switch to {isDarkMode ? "Light Mode" : "Dark Mode"}</button>
        <p></p>
    </div>
  )
}

export default ThemeToggle