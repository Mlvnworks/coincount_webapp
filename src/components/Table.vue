<script setup>
    import TableRow from './TableRow.vue';
    import { history } from '@/system';

   
</script>
<template>
    <section id="history-table-container">
        <div id="table-header">
            <p>Amount</p>
            <p>Date</p>
            <p>Remarks</p>
        </div>
        <div class="table-responsive" style="max-height: 500px;">
             <table id="history-table">
                <tbody>
                    <TableRow v-for="data in history" :key="data.record_id" :data="data"/>
                </tbody>
            </table>
        </div>
    </section>
</template>

<style scoped>
    #history-table-container{
        text-align: center;
        margin-top: 20px;
        border: 1px solid var(--light);
        border-radius: 15px;
        overflow: hidden;
    }

   #table-header{
        display: flex;
        align-items: center;
        justify-content: space-between;
         color: var(--light);
   }
   
   #table-header p{
        flex: 1 1;
        padding-top: 10px;
        font-size: 17px;
        font-weight: bold;
   }

   #history-table{
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
   }

    
</style>    