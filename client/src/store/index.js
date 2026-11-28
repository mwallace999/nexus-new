import { defineStore } from 'pinia';
import socket from '../lib/socket';

function invertBoard(board) {
    return board.map(row => row.reverse()).reverse();
}

export const useGameStore = defineStore('game', {
    state: () => ({
        board: [],
        tokens: [
            // {
            //     tokenPlayer: 1,
            //     hexId: 1,
            //     tokenLevelArray: ['red', 'red', 'green', 'red', 'red', 'red'],
            //     tokenLevel: 6,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 2,
            //     hexId: 2,
            //     tokenLevelArray: ['red', 'blue', 'green', 'blue', 'green'],
            //     tokenLevel: 6,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 1,
            //     hexId: 10,
            //     tokenLevelArray: [],
            //     tokenLevel: 3,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 1,
            //     hexId: 8,
            //     tokenLevelArray: ['red'],
            //     tokenLevel: 2,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 2,
            //     hexId: 2,
            //     tokenLevelArray: ['red', 'blue', 'green'],
            //     tokenLevel: 4,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 2,
            //     hexId: 19,
            //     tokenLevelArray: ['blue', 'blue'],
            //     tokenLevel: 5,
            //     tokenStatusArray: []
            // },
            // {
            //     tokenPlayer: 1,
            //     hexId: 3,
            //     tokenLevelArray: ['red'],
            //     tokenLevel: 3,
            //     tokenStatusArray: []
            // }
        ],
        thisPlayer: 1,
        currentPlayer: 1,
        currentAction: null,
        activeHex: null,
        enemyHex: null,
        playerStyles: {
            1: {
                color: 'white',
                highlightColor: 'black'
            },
            2: {
                color: 'black',
                highlightColor: 'white'
            },
        },
        setup: {
            colors: ['red', 'green', 'blue', 'yellow', 'purple'],
            layout: [5, 6, 7, 8, 9, 8, 7, 6, 5]
        },
        activeModal: null, // 'diceRoller'
        rollResult: null,  // { activeHexId: [3, 4, 5, 2], enemyHexId: [1, 6, 6] }
        rollFilter: null // { activeHexId: [1, 2, 3], enemyHexId: [1, 2] } <-- Array of indexes
    }),
    getters: {
        // Board merged with tokens, flipped for player 2 (the raw board lives in state.board)
        displayBoard: (state) => {
            const boardState = state.board.map(row => row.map(hex => { return {...hex, ...state.tokens.find(token => token.hexId === hex.id)}}));
            return  state.thisPlayer === 1 ? boardState : invertBoard(boardState);
        },
        fetchTokenByHexId: (state) => (hexId) => state.tokens.find(token => token.hexId === hexId),
        fetchHexById: (state) => (hexId) => state.board.flat().find(hex => hex.id === hexId),
        fetchDiceByHexId(state) {
            return (hexId) => {
                const tokenInfo = this.fetchTokenByHexId(hexId);
                if (tokenInfo) {
                    const playerColor = state.playerStyles[tokenInfo.tokenPlayer].color;
                    let colorArray = [...this.fetchTokenByHexId(hexId)?.tokenLevelArray];
                    // Apply filter for selected dice
                    const filter = state.rollFilter?.[hexId] || [];
                    // Add core die
                    colorArray = filter.map(index => colorArray[index]);
                    colorArray.unshift(playerColor)
                    const diceArray = colorArray?.map((level, i) => {
                        return {
                            color: level,
                            value: state.rollResult?.[hexId]?.[i] || '?'
                        }
                    })
                    return diceArray
                } else {
                    return [];
                }
            };
        },
        isCurrentPlayer: (state) => state.thisPlayer === state.currentPlayer
    },
    actions: {
        // --- State updates (were Vuex mutations) ---
        setBoard(board) {
            this.board = board;
        },
        setTokens(tokens) {
            this.tokens = tokens;
        },
        setAction(action) {
            action = action === this.currentAction ? null : action;
            this.currentAction = action;
        },
        setThisPlayer(player) {
            this.thisPlayer = player;
        },
        setRollResult(result) {
            this.rollResult = result;
        },
        setActiveModal(activeModal) {
            this.activeModal = activeModal;
        },
        setCurrentPlayer(currentPlayer) {
            this.currentPlayer = currentPlayer
        },
        drawLevel() {
            console.log('DRAW LEVEL');
            const activeHex = this.fetchHexById(this.activeHex);
            const activeHexToken = this.fetchTokenByHexId(this.activeHex);
            const levelColor = activeHex.hexColor;
            if (activeHexToken.tokenLevelArray.length < activeHexToken.tokenLevel) {
                if (activeHexToken.tokenLevel === 0) activeHexToken.tokenLevel = 1;
                activeHexToken.tokenLevelArray.unshift(levelColor);
            }
        },
        // ON HEX CLICK
        setActiveHex(hexId) {
            console.log('SET ACTIVE HEX:', hexId);
            this.activeHex = hexId;
        },
        setEnemyHex(hexId) {
            this.enemyHex = hexId;
        },
        moveActiveHexToken(hexId) {
            console.log(`MOVE ACTIVE HEX TOKEN --> HEX: ${hexId}`)
            const activeHexToken = this.fetchTokenByHexId(this.activeHex);
            const targetHex = this.fetchHexById(hexId);

            activeHexToken.hexId = hexId;
            targetHex.hexBorderColor = this.playerStyles[this.thisPlayer].color;
            this.activeHex = hexId;
        },
        mergeTokens(hexId) {
            console.log('MERGE TOKENS');
            const targetHexToken = this.fetchTokenByHexId(hexId);
            const activeHexToken = this.fetchTokenByHexId(this.activeHex);

            if (targetHexToken.tokenLevel === 0 || activeHexToken.tokenLevel === 0) targetHexToken.tokenLevel++;

            targetHexToken.tokenLevel =  Math.min(targetHexToken.tokenLevel + activeHexToken.tokenLevel, 6);

            targetHexToken.tokenLevelArray = activeHexToken.tokenLevelArray.concat(targetHexToken.tokenLevelArray).slice(-targetHexToken.tokenLevel);
            this.tokens = this.tokens.filter(token => token.hexId !== this.activeHex);
            this.activeHex = hexId;
        },
        addToken(hexId) {
            console.log('SUMMON TOKEN');
            const targetHex = this.fetchHexById(hexId);

            targetHex.hexBorderColor = this.playerStyles[this.thisPlayer].color;
            const newToken = {
                tokenPlayer: this.thisPlayer,
                hexId,
                tokenLevelArray: [],
                tokenLevel: 0,
                tokenStatusArray: []
            }
            this.tokens.push(newToken);
        },
        addHexClass({ hexId, className }) {
            const targetHex = this.fetchHexById(hexId);
            targetHex.hexStatusArray.push(className);

        },
        removeHexClass({ hexId, className }) {
            const targetHex = this.fetchHexById(hexId);
            targetHex.hexStatusArray = targetHex.hexStatusArray.filter(item => item !== className);
        },
        setRollFilter(filterData) {
            // filterData = {[hexId]: [1, 2, 3]} <-- Array of indexes
            if (!this.rollFilter || !filterData) this.rollFilter = filterData
            else this.rollFilter = {...this.rollFilter, ...filterData};
        },

        // --- Game actions ---
        listenToServerEvents() {
            socket.on('boardState', (boardState) => {
                console.log('SYNCING BOARD STATE', boardState);
                const { tokens, board, enemyHex, activeHex } = boardState;
                this.setBoard(board);
                this.setTokens(tokens);
                this.setEnemyHex(enemyHex);
                this.setActiveHex(activeHex);
            });
            socket.on('rollResult', (result) => {
                console.log('SYNCING ROLL RESULT');
                this.setRollResult(result);
            });
            socket.on('activeModal', (activeModal) => {
                console.log('SYNCING ACTIVE MODAL');
                this.setActiveModal(activeModal);
            });
            socket.on('currentPlayer', (nextPlayer) => {
                console.log('SYNCING CURRENT PLAYER');
                this.setCurrentPlayer(nextPlayer);
            });
            socket.on('thisPlayer', (thisPlayer) => {
                console.log('SETTING THIS PLAYER');
                this.setThisPlayer(thisPlayer);
            });
            socket.on('rollFilter', (filterData) => {
                console.log('SETTING ROLL FILTER');
                this.setRollFilter(filterData);
            });
        },
        handleHexClick(hexId) {
            // console.log(`HEX ${hexId} CLICKED`);
            const activeHexToken = this.fetchTokenByHexId(this.activeHex);
            const targetHexToken = this.fetchTokenByHexId(hexId);

            // HANDLE SUMMON NEW TOKEN
            if (this.currentAction === 'SUMMON') {
                if (!this.fetchTokenByHexId(hexId)) {
                    this.addToken(hexId);
                    this.removeHexClass({ hexId, className: 'hidden' })
                }
            }
            // If clicked hex is enemy hex, de-select enemy
            else if (hexId === this.enemyHex) {
                this.setEnemyHex();
            }

            // CORE HANDLING: MOVE, ATTACK, MERGE, SET-ACTIVE-HEX
            // If active hex has token, and clicked hex is not active hex...
            else if (activeHexToken && hexId !== this.activeHex) {
                // ...and no token on target, then Move
                if (!targetHexToken) {
                    this.moveActiveHexToken(hexId);
                    this.removeHexClass({ hexId, className: 'hidden' })
                }
                // If token on target is...
                else {
                    // Enemy? Attack
                    if (targetHexToken.tokenPlayer !== this.thisPlayer) {
                        this.setEnemyHex(hexId);
                        this.setActiveModal('diceRoller');
                        socket.emit('syncActiveModal', 'diceRoller');
                    }
                    // Yours? Merge
                    else this.mergeTokens(hexId);
                }
            } else {
                hexId = hexId === this.activeHex ? null : hexId;
                if (targetHexToken?.tokenPlayer === this.thisPlayer) {
                    this.setActiveHex(hexId);
                    this.setEnemyHex();
                }
            }
            socket.emit('syncBoardState', {
                tokens: this.tokens,
                board: this.board,
                enemyHex: this.enemyHex,
                activeHex: this.activeHex
            });
        },
        handleActionClick(action) {
            if (action === 'DRAW') {
                this.drawLevel();
                socket.emit('syncBoardState', {
                    tokens: this.tokens,
                    board: this.board,
                    enemyHex: this.enemyHex,
                    activeHex: this.activeHex
                });
            }
            this.setAction(action);
        },
        rollDice() {
            console.log('ROLLING DICE!!!');

            const rolling = () => {
                let playerColorArray = this.fetchTokenByHexId(this.activeHex)?.tokenLevelArray;
                let enemyColorArray =  this.fetchTokenByHexId(this.enemyHex)?.tokenLevelArray;
                const playerFilter = this.rollFilter?.[this.activeHex] || [];
                const enemyFilter = this.rollFilter?.[this.enemyHex] || [];
                playerColorArray = playerFilter.map(index =>  playerColorArray[index]);
                enemyColorArray = enemyFilter.map(index =>  enemyColorArray[index]);
                const result = {
                    [this.activeHex]: Array.from({ length: playerColorArray.length + 1 }, () => Math.ceil(Math.random() * 6)),
                    [this.enemyHex]: Array.from({ length: enemyColorArray.length + 1 }, () => Math.ceil(Math.random() * 6))
                }
                this.setRollResult(result);
                socket.emit('syncRollResult', result);
            }

            // UNCOMMMENT FOR ROLLING ANIMATION
            // const per = 8; // Rolls per second
            // const secs = 1.5; // Duration in seconds
            // const interval = 1000 / per;
            // let executionCount = 0;
            // const startRoll = () => {
            //     if (executionCount < per * secs) {
            //         rolling();
            //         executionCount++;
            //         setTimeout(startRoll, interval);
            //     }
            // }

            // startRoll();

            rolling();

        },
        resetDice() {
            this.setRollResult()
            socket.emit('syncRollResult');
        },
        syncActiveModal(activeModal) {
            console.log('SYNCING ACTIVE MODAL', activeModal)
            this.setActiveModal(activeModal);
            socket.emit('syncActiveModal', activeModal);
        },
        endTurn() {
            const nextPlayer = this.currentPlayer === 1 ? 2 : 1; // Handle multiplayer?
            this.setCurrentPlayer(nextPlayer);
            socket.emit('syncCurrentPlayer', nextPlayer);
            socket.emit('syncBoardState', {
                tokens: this.tokens,
                board: this.board,
                enemyHex: null,
                activeHex: null
            });
        },
        // forceNew = true deals a fresh board; otherwise joins the room's game in progress
        syncNewGame(forceNew = false) {
            socket.emit('syncNewGame', this.setup, forceNew);
        },
        syncRollFilter(filterData) {
            // filterData = {[hexId]: [1, 2, 3]}
            this.setRollFilter(filterData);
            socket.emit('syncRollFilter', filterData);
        }
    }
});
