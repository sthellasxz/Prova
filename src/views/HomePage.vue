<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
        
        <ion-title>Livros</ion-title>
        
        <ion-buttons slot="end">
          <ion-text class="ion-padding" color="primary">
            Olá, {{ nomeUsuario }}
          </ion-text>
          
          <ion-button @click="toggleMostrarFavoritos">  
            <ion-icon :icon="heartOutline"></ion-icon>
            <ion-badge v-if="totalFavoritos > 0" color="danger"> 
              {{ totalFavoritos }} 
            </ion-badge>
          </ion-button>
          
          <ion-button @click="sair"> 
            <ion-icon :icon="logOutOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-card v-for="item in livrosExibidos" :key="item.id"> 
        <img 
          alt="Capa do livro" 
          src="https://abrascolivros.com.br/3321-large_default/o-livro-da-producao-dos-circulos.jpg" 
        />
        <ion-card-header>
          <ion-card-title>{{ item.nome }}</ion-card-title>
          <ion-card-subtitle>{{ item.genero }}</ion-card-subtitle>
        </ion-card-header>
        
        <ion-card-content>
          {{ item.descricao }}
        </ion-card-content>
        
        <ion-row>
          <ion-col>
            <ion-button 
              @click="toggleFavorito(item.id)" 
              :color="item.favorito ? 'danger' : 'medium'"
              fill="clear"
              expand="block"
              size="small">
              <ion-icon 
                :icon="item.favorito ? heart : heartOutline" 
                slot="start"
              ></ion-icon>
              {{ item.favorito ? 'Favoritado' : 'Favoritar' }} 
            </ion-button>
          </ion-col>
          
          <ion-col>
            <ion-button 
              @click="verDetalhes(item.id)" 
              color="primary"
              fill="clear"
              expand="block"
              size="small">
              <ion-icon 
                :icon="eyeOutline" 
                slot="start"
              ></ion-icon>
              Detalhes
            </ion-button>
          </ion-col>
        </ion-row>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
  IonCardContent, IonButton, IonButtons, IonBadge, IonIcon, 
  IonText, IonRow, IonCol, IonMenuButton
} from '@ionic/vue';
import { heart, heartOutline, logOutOutline, eyeOutline } from 'ionicons/icons';
import { useAppStore } from '@/composables/useAppStore';

const router = useRouter();
const { livros, nomeUsuario, totalFavoritos, toggleFavorito, fazerLogout, estaLogado } = useAppStore();

// Verificar login
if (!estaLogado.value) {
  router.push('/login');
}

const mostrarApenasFavoritos = ref(false);

const livrosExibidos = computed(() => {
  if (mostrarApenasFavoritos.value) {
    return livros.value.filter(livro => livro.favorito);
  }
  return livros.value;
});

const toggleMostrarFavoritos = () => {
  mostrarApenasFavoritos.value = !mostrarApenasFavoritos.value;
};

const sair = () => {
  fazerLogout();
  router.push('/login');
};

const verDetalhes = (id: string) => {
  router.push(`/livro/${id}`);
};
</script>

<style scoped>
ion-card {
  margin: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border-radius: 12px;
  overflow: hidden;
}

ion-card img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

ion-row {
  padding: 8px 16px 16px 16px;
}
</style>