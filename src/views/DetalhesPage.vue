<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>Detalhes do Livro</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div v-if="livro">
        <ion-card>
          <img alt="Capa do livro" src="https://abrascolivros.com.br/3321-large_default/o-livro-da-producao-dos-circulos.jpg" />
          
          <ion-card-header>
            <ion-card-title>{{ livro.nome }}</ion-card-title>
            <ion-card-subtitle>{{ livro.genero }}</ion-card-subtitle>
          </ion-card-header>
          
          <ion-card-content>
            <!-- Autor -->
            <div class="info-section">
              <ion-icon :icon="personOutline" class="info-icon"></ion-icon>
              <div>
                <h2>Autor</h2>
                <p>{{ livro.autor  }}</p>
              </div>
            </div>

            <!-- Data de lançamento -->
            <div class="info-section">
              <ion-icon :icon="calendarOutline" class="info-icon"></ion-icon>
              <div>
                <h2>Data de Lançamento</h2>
                <p>{{ livro.datal  }}</p>
              </div>
            </div>

            <!-- Descrição -->
            <div class="info-section">
              <ion-icon :icon="bookOutline" class="info-icon"></ion-icon>
              <div>
                <h2>Descrição</h2>
                <p>{{ livro.descricao }}</p>
              </div>
            </div>

            <!-- Status Favorito -->
            <div class="info-section">
              <ion-icon :icon="livro.favorito ? heart : heartOutline" class="info-icon"></ion-icon>
              <div>
                <h2>Status</h2>
                <ion-badge :color="livro.favorito ? 'danger' : 'medium'">
                  {{ livro.favorito ? 'Favoritado ❤️' : 'Não favoritado 🤍' }}
                </ion-badge>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-card v-else>
        <ion-card-content class="ion-text-center">
          <p>Livro não encontrado</p>
          <ion-button router-link="/" expand="block" fill="clear">
            Voltar para lista
          </ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
  IonCardContent, IonButton, IonButtons, IonBackButton,
  IonBadge
} from '@ionic/vue';
import { personOutline, calendarOutline, bookOutline, heart, heartOutline } from 'ionicons/icons';
import { useAppStore } from '@/composables/useAppStore';

const route = useRoute();
const { livros } = useAppStore();

const livroId = route.params.id as string;
const livro = ref(livros.value.find(l => l.id === livroId));

// Debug para ver o que está vindo
console.log('ID do livro:', livroId);
console.log('Livro encontrado:', livro.value);

onMounted(() => {
  livro.value = livros.value.find(l => l.id === livroId);
  console.log('Livro atualizado:', livro.value);
});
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

.info-section {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 24px;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.info-icon {
  font-size: 24px;
  color: var(--ion-color-primary);
  margin-top: 4px;
}

.info-section div {
  flex: 1;
}

h2 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 4px 0;
  color: var(--ion-color-dark);
}

p {
  margin: 0;
  color: var(--ion-color-medium);
  line-height: 1.4;
}
</style>