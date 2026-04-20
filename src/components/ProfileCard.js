import { useState } from 'react';

function ProfileCard() {
    const [name, setName] = useState('Your Name');
    const [role, setRole] = useState('Student');
    const [color, setColor] = useState('#61dafb'); // Default React blue

    return (
        <div style={{ display: 'flex', gap: '40px', padding: '20px', fontFamily: 'Arial' }}>

            {/* LEFT SIDE: The Inputs (The "Controls") */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h3>Customize Your Card</h3>

                <label>Name:</label>
                <input
                    type="text"
                    placeholder="Enter name"
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Role:</label>
                <select onChange={(e) => setRole(e.target.value)}>
                    <option value="Student">Student</option>
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                </select>

                <label>Card Color:</label>
                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                />
            </div>

            <div style={{
                flex: 1,
                padding: '20px',
                borderRadius: '15px',
                backgroundColor: color,
                color: '#fff',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '50px' }}>👤</div>
                <h2>{name}</h2>
                <p style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>{role}</p>
                <p>UMSI 579 Final Project</p>
            </div>

        </div>
    );
}

export default ProfileCard;