import { ref } from "vue"

export const API_URL = "https://constitutional-halibut-coincount-c3621ce7.koyeb.app/";

export const balance = ref("loading...");

export const history = ref([]);

export const loading = ref(false);

export const newModalState = ref(false);


export const clearData = async () => {
    loading.value = true;

    if(!window.confirm("Are you sure you want to clear all data? This action cannot be undone.")){
        loading.value = false;
        return;
    }

    const clearHistory = await fetch(API_URL.concat("?clear-data"));
    const response = await clearHistory.json();


    if(response.status != "success"){
        loading.value = false;
        return alert("Error clearing data");
    }else{
        balance.value = 0;
        history.value = [];
        loading.value = false;
    }
};



export const setModalState = (state) => {
    newModalState.value = state;
}


export  const newTransaction = async (method, amount, remark) => {
    if(amount == 0 || amount == ""){
        return
    }

    const datetime = Date.now(); // get current timestamp in milliseconds
    let data = {
        method,
        amount,
        remark,
        datetime
    }

    loading.value = true;
    const submitNewTransaction =  await fetch(API_URL.concat(""), {
        method: "POST",
        body: JSON.stringify({...data, "new-record" : true}), // convert JS object to JSON string
        headers: {
            "Content-Type": "application/json"
        }
    });

    const response = await submitNewTransaction.json();

    if(response.status != "success"){
        return alert("Error submitting new transaction");
        
    }else{
        switch(method){
        case 'add': 
            balance.value += amount;
            break;
        case 'get':
            balance.value -= amount
        }

        history.value.unshift(data);
        loading.value = false;          
        setModalState(false)
    }
}
    