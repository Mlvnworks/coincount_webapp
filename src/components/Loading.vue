<script setup>
</script>
<template>
    <section id="loading">
       <div></div>
    </section>
</template>
<style scoped>
    #loading{
        position: fixed;
        inset: 0;
        background-color: #22222289;
        backdrop-filter: blur(2px);
        z-index: 999;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    #loading > div{
        border: 8px solid var(--light);
        border-top: 8px solid var(--primary);
        border-radius: 50%;
        width: 60px;
        height: 60px;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
</style>