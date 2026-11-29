<template>
    <div class="hexagon outer-border" @click="console.log('HEX CLICKED', hexData); handleHexClick(hexData.id)">
        <div :class="['hexagon', 'inner-border', ...hexData.hexStatusArray]" :style="{ backgroundColor: hexData.hexBorderColor || hexData.hexColor}">
        <div :class="['hexagon', 'inner-hex', ...hexData.hexStatusArray]" :style="innerHexStyle">
            <token-layout
                v-if="hexData.tokenPlayer"
                :token-data="hexData"
                :is-animated="true"
            />
        </div>
        </div>
    </div>
</template>

<script>
import TokenLayout from './TokenLayout.vue'
import { mapActions } from 'pinia';
import { useGameStore } from '../../../store';
import landImages from '../../../lib/landImages';


export default {
    components: {
        TokenLayout
    },
    props: {
        hexData: Object,
    },
    data() {
        return {};
    },
    computed: {
        // Land artwork for the hex's color, with the plain color as a fallback
        innerHexStyle() {
            const image = landImages[this.hexData.hexColor];
            return {
                backgroundColor: this.hexData.hexColor,
                backgroundImage: image ? `url(${image})` : 'none'
            };
        }
    },
    methods: {
        ...mapActions(useGameStore, ['handleHexClick'])
    },
};
</script>

<style scoped>
.hexagon {
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
}
.outer-border {
    width: 100px;
    height: 110px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: black;
  
}
.inner-border {
    width: 96px;
    height: 106px;
    display: flex;
    justify-content: center;
    align-items: center;
  
}
.inner-hex {
    width: 86px;
    height: 96px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-size: cover;
    background-position: center;
}
.hidden {
    /* Shorthand so unrevealed hexes hide the land artwork as well as the color */
    background: rgb(64, 64, 64) !important;
}
</style>