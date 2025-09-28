<script setup>
    import { balance, setModalState } from '@/system';
    
</script>
<template>
    <section id="balance-box" @click="setModalState(true)">
        <div class="text-center">
             <h3 class="h3" id="">P {{ balance.toLocaleString() }}</h3>
            <p>Total Balance</p>    
        </div>
    </section>
</template>


<style scoped>
    #balance-box{
        background: linear-gradient(to right bottom, gold, orange);
        margin-top:50px;
        padding: 15px;
        border-radius: 20px;
        cursor: pointer;
        height: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

     #balance-box h3{
        color: var(--light);
        font-size: 50px;
        font-weight: bold;
        text-shadow: 0px 2px 3px #aaa;
     }

     #balance-box p{
        font-weight: bold;
        margin-top: 15px;
        color: var(--primary);
     }
</style>