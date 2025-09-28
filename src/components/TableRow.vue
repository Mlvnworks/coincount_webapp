<script setup>
    import { defineProps } from 'vue';
    import { formatTimestamp } from '@/tools';

    defineProps({
        data:{
            type: Object
        },
    })
</script>

<template>
     <tr class="trow" >
        <td>{{ data.amount.toLocaleString() }}</td>
        <td>{{ formatTimestamp(data.datetime) }}</td>
        <td>{{ data.remark }}</td>
    </tr>
</template>

<style scoped>
    .trow{
        cursor: pointer;
    }
    
    .trow td{
        border: 1px solid var(--light);
        color: var(--light);
        padding-block: 8px;
        font-size: 12px;
    }

    .trow  td:first-of-type{
        border-left: none;
    }

    .trow td:last-of-type{
        border-right: none;
    }

    .trow:last-of-type td{
        border-bottom: none;
    }

    

</style>