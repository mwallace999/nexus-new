<template>
    <div class="player-actions-grid">
        <button v-for="action in actions" :key="action.id"
            :class="{
                'player-action-button':  true,
                'active': action.id === currentAction
            }"
            @click="handleActionClick(action.id)"
        >
            {{ action.label }}
        </button>
    </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useGameStore } from '../../../store';

export default {
    components: {
    },
    data() {
        return {
            actions: [
                { id: 'SUMMON', label: 'SUMMON' },
                { id: 'PLAYER_TBD', label: '???' }
            ]
        };
    },
    computed: {
        ...mapState(useGameStore, ['currentAction', 'activeHex'])
    },
    methods: {
        ...mapActions(useGameStore, ['handleActionClick']),
    },
};
</script>

<style scoped>
.player-actions-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    gap: 8px;
    padding: 10px;
    overflow: hidden;
}
.player-action-button {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid #1a1a1a;
    border-radius: 8px;
    background:
        linear-gradient(rgba(30, 28, 26, 0.72), rgba(30, 28, 26, 0.72)),
        url('../../../assets/table/Stone.jpg') center / cover;
    color: var(--cream);
    text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.6);
    font-family: inherit;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 2px;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.15),
        inset 0 -2px 3px rgba(0, 0, 0, 0.25),
        0 3px 0 #000,
        0 4px 8px rgba(0, 0, 0, 0.45);
    cursor: pointer;
    transition: background 0.15s, transform 0.08s, box-shadow 0.08s;
}
.player-action-button:hover {
    background:
        linear-gradient(rgba(30, 28, 26, 0.55), rgba(30, 28, 26, 0.55)),
        url('../../../assets/table/Stone.jpg') center / cover;
}
.player-action-button:active {
    transform: translateY(2px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 1px 0 #000;
}
/* Selected action */
.player-action-button.active {
    background:
        linear-gradient(rgba(120, 88, 20, 0.7), rgba(80, 58, 12, 0.75)),
        url('../../../assets/table/Stone.jpg') center / cover;
    color: var(--brass-light);
    text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.6);
    border-color: var(--brass);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 3px 0 #000, 0 0 12px rgba(240, 207, 106, 0.7);
}
</style>