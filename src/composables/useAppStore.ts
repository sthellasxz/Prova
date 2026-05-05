
    import { ref, computed } from 'vue';

    // interface do livro 
    interface Livro {
      id: string;
      nome: string;
      genero: string;
      descricao: string;
      autor: string;
      datal: string;
      favorito: boolean;
      
    }
 
    // interface usuario 
    interface Usuario {
      id: number;
      nome: string;
      email: string;
    }

    // Estado global ( como vai ficar inicialmente )
    const usuario = ref<Usuario | null>(null);
    const livros = ref<Livro[]>([
      {
        id: '1',
        nome: 'Quebrando o gelo',
        genero: 'romance, drama',
        descricao: 'Um livro cheio de reviravoltas...',
        autor: 'Hannah Grace' ,
        datal: '30 de junho de 2023',
        favorito: false
      },
      {
        id: '2',
        nome: 'Não é amor',
        genero: 'romance, drama',
        descricao: 'Conta a história de Rue e Eli...',
        autor: 'Ali Hazelwood' ,
        datal: '4 de julho de 2024',
        favorito: false
      },
      {
        id: '3',
        nome: 'O Diário de Anne Frank',
        genero: 'biografia, história',
        descricao: 'Um livro emocionante sobre a Segunda Guerra Mundial',
        autor: ' Anne Frank' ,
          datal: '25 de junho de 1947',
        favorito: false
      }
    ]);

    // Carregar dados salvos 
    function carregarDados() {
      const usuarioSalvo = localStorage.getItem('usuario');
      if (usuarioSalvo) {
        try {
          usuario.value = JSON.parse(usuarioSalvo); // json que carrega no navegador 
          console.log('Usuário carregado:', usuario.value);
        } catch(e) {
          console.error('Erro ao carregar usuário:', e);
        }
      }
      
      const livrosSalvos = localStorage.getItem('livros');  //mesma coisa pros livros igual o do usuario 
      if (livrosSalvos) {
        try {
          livros.value = JSON.parse(livrosSalvos);
          console.log('Livros carregados:', livros.value);
        } catch(e) {
          console.error('Erro ao carregar livros:', e);
        }
      }
    }

    function salvarDados() {
      localStorage.setItem('usuario', JSON.stringify(usuario.value));
      localStorage.setItem('livros', JSON.stringify(livros.value));
      console.log('Dados salvos:', { usuario: usuario.value, livros: livros.value });
    }

    // Carregar dados ao iniciar
    carregarDados();

    export function useAppStore() {
      // verificacao do login 
      const estaLogado = computed(() => {    
        const logado = !!usuario.value;
        console.log('estaLogado:', logado);
        return logado;
      });
      
      const nomeUsuario = computed(() => usuario.value?.nome || '');
      const emailUsuario = computed(() => usuario.value?.email || '');
      
      function fazerLogin(email: string, senha: string) {
        console.log('Tentando login com:', email, senha);
        
       // login e cadastro so com essa senha e o email e qualquer um 
        if (senha === '123456') {
          usuario.value = {
            id: 1,
            nome: email.split('@')[0], // Pega o nome antes do @
            email: email
          };
          salvarDados();
          console.log('Login sucesso! Usuário:', usuario.value);
          return true;
        }
        
        console.log('Login falhou! Senha incorreta');
        return false;
      }
      
      function fazerLogout() {
        console.log('Fazendo logout');
        usuario.value = null;
        salvarDados();
      }
      
      //Livros 

      //mostra total de livros favoritados 
      const totalFavoritos = computed(() => {
        return livros.value.filter(livro => livro.favorito).length;
        //vai retornar os livros filtrados que estao favoritados ja 
      });
      
      const livrosFavoritos = computed(() => {
        return livros.value.filter(livro => livro.favorito)
        //aqui ele pega os livros filtrados 
      });
      //funcao para favoritar 
      function toggleFavorito(id: string) {
        const livro = livros.value.find(l => l.id === id);
        if (livro) {
          livro.favorito = !livro.favorito;
          salvarDados();
          console.log(`Livro ${livro.nome} favorito: ${livro.favorito}`);
        }
      }
      
      return {
        usuario,
        livros,
        estaLogado,
        nomeUsuario,
        emailUsuario,
        fazerLogin,
        fazerLogout,
        totalFavoritos,
        livrosFavoritos,
        toggleFavorito
      };
    }