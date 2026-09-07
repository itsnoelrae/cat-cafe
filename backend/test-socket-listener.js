import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { io } from 'socket.io-client';

dotenv.config();

const secretStr = process.env.TWITCH_EXTENSION_SECRET;
if (!secretStr) {
    console.error('❌ Error: TWITCH_EXTENSION_SECRET is missing from your .env file.');
    process.exit(1);
}

const secret = Buffer.from(secretStr, 'base64');
const TEST_BROADCASTER_ID = '12345678';

const fakeTwitchPayload = {
    channel_id: TEST_BROADCASTER_ID,
    user_id: '87654321',
    role: 'viewer'
};

const token = jwt.sign(fakeTwitchPayload, secret, { expiresIn: '1h' });

console.log('🔌 Connecting to WebSocket server at http://localhost:8080 ...');
const socket = io('http://localhost:8080');

socket.on('connect', () => {
    console.log(`✅ Client connected to Socket.io with ID: ${socket.id}`);
    console.log(`📡 Emitting 'join-room' for Broadcaster ID: ${TEST_BROADCASTER_ID}`);
    
    // Simulate what the OBS overlay will do on mount
    socket.emit('join-room', TEST_BROADCASTER_ID);

    // Wait 500ms for room join to register on the server, then fire transaction
    setTimeout(triggerBitsTransaction, 500);
});

// Listen for the broadcast sent specifically to our joined room
socket.on('fire-visual', (data) => {
    console.log('\n🎉 SUCCESS! Event received in broadcaster room:');
    console.log(data);
    console.log('\n✅ Verification complete: Room joining and event broadcasting are fully working!');
    
    socket.disconnect();
    process.exit(0);
});

socket.on('connect_error', (err) => {
    console.error('❌ Socket connection error. Is your server running on port 8080?', err.message);
    process.exit(1);
});

function triggerBitsTransaction() {
    console.log('💳 Sending simulated Bits webhook to /api/bits-transaction...');
    
    fetch('http://localhost:8080/api/bits-transaction', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ sku: 'test_explosion_100', amount: 100 })
    })
    .then(res => res.json())
    .then(data => {
        console.log('💻 Server HTTP response:', data);
    })
    .catch(err => {
        console.error('❌ Failed to trigger transaction:', err.message);
    });
}