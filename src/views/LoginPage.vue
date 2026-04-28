<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button />
        </ion-buttons>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div style="text-align: center; margin-bottom: 30px;">
        <h2>🔐 Entrar</h2>
        <p>Digite seus dados</p>
      </div>

      <ion-item>
        <ion-label position="stacked">E-mail</ion-label>
        <ion-input v-model="email" type="email" placeholder="admin@email.com"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Senha</ion-label>
        <ion-input v-model="senha" type="password" placeholder="123456"></ion-input>
      </ion-item>

      <ion-button @click="entrar" expand="block" style="margin-top: 24px;">
        Entrar
      </ion-button>

      <div style="text-align: center; margin-top: 16px;">
        <p>Não tem conta? 
          <ion-text color="primary" @click="irParaCadastro" style="cursor: pointer;">Cadastre-se</ion-text>
        </p>
      </div>
        <div style="text-align: center; margin-top: 16px;">
        <p> Esqueceu a Senha ? 
          <ion-text color="primary" @click="irPararecuperar" style="cursor: pointer;">Recuperar</ion-text>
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

const entrar = () => {
  if (senha.value === '123456') {
    const usuario = {
      nome: email.value.split('@')[0],
      email: email.value
    };
    localStorage.setItem('usuario', JSON.stringify(usuario));
    router.push('/');
  } else {
    alert('Senha incorreta! Use 123456');
  }
};

const irParaCadastro = () => {
  router.push('/cadastro');
};

const irPararecuperar = () => {
  router.push('/recuperar');
};
</script>