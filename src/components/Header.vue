<script setup>
    import logo from "@/assets/svg/logo.svg"
    import { clearData } from "@/system";

    defineProps({
        title: {
            type: String,
            default: "CoinCount"
        },
    })

</script>

<template>
    <header id="main-header">
        <div class="d-flex align-items-center justify-content-center gap-3">   
              <img :src="logo" alt="" id="logo">
              <h1 class="h2">{{ title }}</h1>
          </div>
          <button id="clear-btn" @click="clearData()">Clear Data</button>
    </header>
</template>

<style scoped>
    #main-header{
        display: flex;
        padding: 8px;
        align-items: center;
        justify-content: space-between;
        background-color: var(--primary);
        color: var(--light);
        border-bottom: .5px solid #555;
    }

    #main-header #logo{
        width: 50px;
        height: 50px;
    }


    #clear-btn{
        background: none;
        border: 1px solid var(--light);
        color: var(--light);
        padding: 8px;
        border-radius: 5px;
    }

     #clear-btn:hover{
        background: var(--light);
        color: var(--primary);
     }
</style>