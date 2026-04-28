<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title>Cadastro</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div style="text-align: center; margin-bottom: 30px;">
        <h2>📝 Criar Conta</h2>
        <p>Preencha seus dados</p>
      </div>

      <ion-item>
        <ion-label position="stacked">E-mail</ion-label>
        <ion-input v-model="email" type="email" placeholder="seu@email.com"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Senha</ion-label>
        <ion-input v-model="senha" type="password" placeholder="123456"></ion-input>
      </ion-item>

      <ion-button @click="cadastrar" expand="block" style="margin-top: 24px;">
        Cadastrar
      </ion-button>

      <div style="text-align: center; margin-top: 16px;">
        <p>Já tem conta? 
          <ion-text color="primary" @click="irParaLogin" style="cursor: pointer;">Faça login</ion-text>
        </p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonMenuButton, IonInput, IonButton, IonItem, 
  IonLabel, IonText
} from '@ionic/vue';

const router = useRouter();
const email = ref('');
const senha = ref('');

const cadastrar = () => {
  if (senha.value === '123456') {
    const usuario = {
      nome: email.value.split('@')[0],
      email: email.value
    };
    localStorage.setItem('usuario', JSON.stringify(usuario));
    alert('Cadastro realizado!');
    router.push('/');
  } else {
    alert('Use a senha 123456');
  }
};

const irParaLogin = () => {
  router.push('/login');
};
</script>