<script setup>
    import { onMounted } from 'vue';

    import { balance, history, loading, newModalState, API_URL } from '@/system';

    import Header from './components/Header.vue';
    import BalanceBox from './components/BalanceBox.vue';
    import Table from './components/Table.vue';
    import NewModal from './components/NewModal.vue';
    import Loading from './components/Loading.vue';
    import Footer from './components/Footer.vue';

    const askPin = () => {
      if(!localStorage.getItem("user")){
        const pin = prompt("Enter Password");
        if(pin !== "mlvnworks"){
          location.href = "https://youtu.be/s-qNR1hY_8w?si=SapJzcfy37_WeFBb";
        }else{
          localStorage.setItem("user", true);
        }
      }
    }

    askPin();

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
      <NewModal  v-if="(newModalState)" />
      <Loading v-if="loading" />
  </section>  
  <Footer />
</template>

<style scoped>
  #content-container{
    width: min(620px, 90vw);
    margin-inline: auto;
  }
</style>