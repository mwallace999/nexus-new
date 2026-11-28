<template>
    <div class="board-viewport" ref="viewport">
        <div class="board" ref="board" :style="{ transform: `translate(-50%, -50%) scale(${scale})` }">
            <div class="row-container" v-for="(row, r) in board" :key="`row${r}`">
                <div class="hex-row">
                    <hex-layout v-for="(hex, h) in row" :key="`hex${r}-${h}`" :hex-data="hex"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import HexLayout from './HexLayout.vue';
import { mapActions, mapState } from 'pinia';
import { useGameStore } from '../../../store';

export default {
    components: {
        HexLayout
    },
    data() {
        return {
            scale: 1
        };
    },
    mounted() {
        this.syncNewGame();
        // Scale the board to fit its container whenever either one changes size
        this.resizeObserver = new ResizeObserver(() => this.fitBoard());
        this.resizeObserver.observe(this.$refs.viewport);
        this.resizeObserver.observe(this.$refs.board);
    },
    beforeUnmount() {
        this.resizeObserver?.disconnect();
    },
    computed: {
        ...mapState(useGameStore, { board: 'displayBoard' }),
    },
    methods: {
        ...mapActions(useGameStore, ['syncNewGame']),
        fitBoard() {
            const { viewport, board } = this.$refs;
            if (!viewport || !board) return;
            // offsetWidth/Height give the board's natural (unscaled) size
            const boardWidth = board.offsetWidth;
            const boardHeight = board.offsetHeight;
            if (!boardWidth || !boardHeight) return;
            this.scale = Math.min(
                viewport.clientWidth / boardWidth,
                viewport.clientHeight / boardHeight,
                1
            );
        }
    }
};
</script>

<style scoped>
.board-viewport {
    position: relative;
    align-self: stretch;
    flex: 1;
    overflow: hidden;
}
.board {
    /* Absolutely positioned so its natural size doesn't stretch the page grid */
    position: absolute;
    top: 50%;
    left: 50%;
    width: max-content;
    transform-origin: center;
    padding-bottom: 25px;
}
.row-container {
    display: flex;
    justify-content: center;
    align-items: center;
}
.hex-row {
    display: flex;
    gap: 3px;
    margin-bottom: -25px;
}
</style>
