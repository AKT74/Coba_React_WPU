import React, { useState } from 'react';
import ReactDOM from 'react-dom';

export default function App() {
    const handleClick = () => {
        alert('Button clicked!');
        document.querySelector('h1').style.color = 'red';
    };

    return (
        <div>
            <h1 style={{ color: 'black' }}>Hello World</h1>
            <button onClick={handleClick}>Click me</button>
        </div>
    );
}
