<script setup>
    import { onMounted } from 'vue';

    import { balance, history, loading, newModalState, setModalState, newTransaction, API_URL } from '@/system';

    import Header from './components/Header.vue';
    import BalanceBox from './components/BalanceBox.vue';
    import Table from './components/Table.vue';
    import NewModal from './components/NewModal.vue';
    import Loading from './components/Loading.vue';
  

    onMounted(async () => {
      try{
        const getBalance = await fetch(API_URL.concat("?get-balance"));
        const getHistory = await fetch(API_URL);
        
        const historyData = await getHistory.json();
        const balanceData = await getBalance.json();

        balance.value = balanceData.status == "success" ? balanceData.total_balance : "Error";
        history.value = historyData.status == "success" ? historyData.data.reverse() : [];

      }catch(err){
        balance.value = "Error"
      }
    });

</script>

<template>
  <Header />
  <section id="content-container">
      <BalanceBox />
      <Table />
      <NewModal  v-if="(newModalState)" :onClose="setModalState" :onAdd="newTransaction" />
      <Loading v-if="loading" />
  </section>  
</template>

<style scoped>
  #content-container{
    width: min(620px, 90vw);
    margin-inline: auto;
  }
</style>