import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { createBoard } from './controller/board.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// DATA STORE
// Each room: { id, players: [{ socket, playerNumber }], boardState, currentPlayer }
const dataStore = {
    rooms: new Map(),
    nextRoomId: 1
}

// HELPER FUNCTIONS
const getRoom = (socket) => Array.from(socket.rooms)[1];

const findOpenRoom = () => Array.from(dataStore.rooms.values()).find((room) => room.players.length < 2);

const createRoom = () => {
    const room = { id: dataStore.nextRoomId++, players: [], boardState: null, currentPlayer: 1 };
    dataStore.rooms.set(room.id, room);
    return room;
}

const logRooms = () => console.log('ROOMS', Array.from(dataStore.rooms.values()).map(({ id, players }) => ({ id, players })));

// SOCKET.IO HANDLING
io.on('connection', (socket) => {
    const room = findOpenRoom() || createRoom();
    const playerNumber = room.players[0]?.playerNumber === 1 ? 2 : 1;
    room.players.push({ socket: socket.id, playerNumber });

    socket.join(room.id);
    console.log(`A user connected to Room ${room.id}`);
    logRooms();
    // Emit PlayerNumber to sync client
    io.to(socket.id).emit('thisPlayer', playerNumber);

    socket.on('disconnect', () => {
        room.players = room.players.filter((client) => client.socket !== socket.id);
        if (room.players.length === 0) dataStore.rooms.delete(room.id);
        console.log('A user disconnected');
        logRooms();
    });

    // Joining a room with a game in progress catches the client up instead of resetting it.
    // forceNew (from the NEW GAME button) always deals a fresh board.
    socket.on('syncNewGame', (setup, forceNew) => {
        if (room.boardState && !forceNew) {
            io.to(socket.id).emit('boardState', room.boardState);
            io.to(socket.id).emit('currentPlayer', room.currentPlayer);
            return;
        }
        const board = createBoard(setup);
        room.boardState = {
            tokens: [],
            board,
            activeHex: null,
            enemyHex: null
        }
        io.to(room.id).emit('boardState', room.boardState);
    });

    socket.on('syncBoardState', (boardState) => {
        const userRoom = getRoom(socket);
        console.log(`SYNCING BOARD STATE: Room ${userRoom}`);
        room.boardState = boardState;
        io.to(userRoom).emit('boardState', boardState);
    })

    socket.on('syncRollResult', (rollResult) => {
        const userRoom = getRoom(socket);
        console.log(`SYNCING ROLL RESULT: Room ${userRoom}`);
        io.to(userRoom).emit('rollResult', rollResult);
    })

    socket.on('syncActiveModal', (activeModal) => {
        const userRoom = getRoom(socket);
        console.log(`SYNCING ACTIVE MODAL: Room ${userRoom}`);
        io.to(userRoom).emit('activeModal', activeModal);
    })

    socket.on('syncCurrentPlayer', (nextPlayer) => {
        const userRoom = getRoom(socket);
        console.log(`SYNCING CURRENT PLAYER: Room ${userRoom}`);
        room.currentPlayer = nextPlayer;
        io.to(userRoom).emit('currentPlayer', nextPlayer);
    })

    socket.on('syncRollFilter', (filterData) => {
        const userRoom = getRoom(socket);
        console.log(`SYNCING ROLL FILTER: Room ${userRoom}`);
        io.to(userRoom).emit('rollFilter',filterData);
    })
    
});

// START SERVER
const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

