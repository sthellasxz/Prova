<template>
  <IonPage>
    <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-menu-button />
    </ion-buttons>
    <ion-title>Recuperar Senha </ion-title>
  </ion-toolbar>
</ion-header>
    
    <IonContent>
       <p>Informe seu Email </p>
      
  
      <IonItem class="Emailcnpj">
        <IonLabel position="stacked">Email </IonLabel>
        <IonInput v-model="email" type="text"></IonInput>  
      </IonItem>

  
      <ion-button @click="fazerlogin">Entrar</ion-button>





    </IonContent>
  </IonPage>
   
</template>

<script setup lang="ts">
import { ref } from 'vue';  
import {
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonButtons,
  IonMenuButton,
  IonInput,    
  IonButton,
  IonItem,  
  IonLabel
} from '@ionic/vue';
import { useRouter } from 'vue-router';
const router = useRouter();




const email = ref('');


const fazerlogin = () => {
 
  router.push('/Home');


};






</script>