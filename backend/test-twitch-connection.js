import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// local local .env so we can grab secrets
dotenv.config();

const secretStr = process.env.TWITCH_EXTENSION_SECRET || 'your_extension_secret_here';
const secret = Buffer.from(secretStr, 'base64');

// 1. test Twitch token
const fakeTwitchPayload = {
    channel_id: '12345678',
    user_id: '87654321',
    role: 'viewer'
};

const token = jwt.sign(fakeTwitchPayload, secret, { expiresIn: '1h'});
console.log('Generated Test Token:', token);

// 2. Ping server to test middleware
fetch('http://localhost:8080/api/bits-transaction', {
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ sku: 'test', amount: 1 })
})
.then(res => res.json())
.then(data => console.log('Server response:', data))
.catch(err => console.error('Error:', err));