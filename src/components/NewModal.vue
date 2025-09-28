<script setup>
    import { ref,  defineProps } from 'vue';
    import { setModalState, newTransaction } from '@/system';
   
    const amount = ref('');
    const remark = ref('');


    defineProps({
        onClose: {
            type: Function
        },

        onAdd:{
            type: Function
        }
    })


</script>

<template>
    <section id="new-modal" >
        <div>
            <button class="btn btn-outline-light" id="close" @click="setModalState(false)"><i class="bi bi-x"></i></button>
            <form action="" @submit="(e) => e.preventDefault()">
                <div class="input">
                    <label for="">Amount</label>
                    <input type="number" v-model="amount" id="" placeholder="0.00">
                </div>
                <div class="input">
                    <label for="">Remark</label>
                    <input type="text" id="" v-model="remark" placeholder="Enter remark">
                </div>
                <div id="action-group">
                    <button id="get-btn" type="button" @click="newTransaction('get', amount, remark)">
                        GET
                    </button>
                    <button id="add-btn" type="button" @click="newTransaction('add', amount, remark)">
                        ADD
                    </button>
                </div>
            </form>
        </div>
    </section>
</template>

<style scoped>
    #new-modal{
        position: fixed;
        inset: 0;
        z-index: 999;
        background-color: #2222225c;
        backdrop-filter: blur(5px);
        display: flex;
    }

    #new-modal > div{
        background: linear-gradient(to bottom right, gold, orange);
        padding: 15px;
        border-radius: 15px;
        margin: auto;
        width: min(500px, 90vw);
        position: relative;
    }


    #close{
        position: absolute;
        top: 15px;
        right: 15px;
    }

    .input{
        margin-top: 20px;
    }
    .input label{
        font-size: 18px;
        font-weight: bold;
    }

     .input input{
        width: 100%;
        font-size: 23px;
        font-weight: bold;
        border: none;
        padding: 12px;
        outline: none;
        border-radius: 10px;
     }

    #action-group{
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 15px;
        gap: 10px;
    }

    #action-group button{
        flex:  1 1;
        font-size: 19px;
        padding: 10px;
        font-weight: bolder;
        border-radius: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    #get-btn{
        color: red;
        border: 2px solid red;
        
    }
   
    #add-btn{
        color: green;
        border: 2px solid green;
    }
</style>
