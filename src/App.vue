<template>
  <ion-app>
    <ion-menu right="true" content-id="main-content">
      <ion-header>
        <ion-toolbar>
          <ion-title>Livros</ion-title>
          <ion-buttons slot="start">
           
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <ion-list>
          <ion-item button @click="irparainicial">
            <ion-icon slot="start" :icon="homeOutline"></ion-icon>
            <ion-label>Home</ion-label>
          </ion-item>
          <ion-item button @click="irparalogin">
            <ion-icon slot="start" :icon="personOutline"></ion-icon>
            <ion-label>Login</ion-label>
          </ion-item>
          <ion-item button @click="irparacadastro">
            <ion-icon slot="start" :icon="personAddOutline"></ion-icon>
            <ion-label>Cadastro</ion-label>
          </ion-item>
        </ion-list>
      </ion-content>
    </ion-menu>

    <ion-router-outlet id="main-content"></ion-router-outlet>
  </ion-app>
</template>

<script setup lang="ts">
import { 
  IonApp,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonButtons  // ← ADICIONEI ESTE IMPORT
} from '@ionic/vue';

import { homeOutline, personAddOutline, personOutline } from 'ionicons/icons';
import { useRouter } from 'vue-router';
import { menuController } from '@ionic/vue';

const router = useRouter();

const irparainicial = async () => {
  await menuController.close();
  router.push('/home');
};

const irparalogin = async() => {
  await menuController.close();
  router.push('/Login');
};

const irparacadastro = async() => {
  await menuController.close();
  router.push('/cadastro');
};
</script>