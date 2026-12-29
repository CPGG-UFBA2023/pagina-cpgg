# Revisão da versão em inglês
# Acesso de Michel

- [x] Concluir conta de Michel com senha provisória válida e vínculo ao LAIGA
- [x] Mostrar troca de senha após login, exigindo senha atual e nova
- [x] Verificar troca de senha e acesso com a conta real de Michel

# Recuperação de senha

- [x] Substituir recriação de conta por envio seguro do link de recuperação
- [x] Testar prevenção de envios repetidos e tratamento de falhas
- [x] Atualizar com segurança a senha de envio informada pelo responsável
- [ ] Confirmar entrega real — teste em 11/11/2026 às 20:50 UTC parou no limite temporário de envios; repetir após 21:37 UTC (18:37 na Bahia)

# Controle de acessos

# Acesso às pastas do LAIGA

- [x] Confirmar a divergência entre a autorização das pastas e do repositório
- [x] Usar a autorização do repositório sem encerrar a sessão do site
- [x] Validar regras e navegação das pastas com testes e respostas simuladas
- [ ] Verificar com conta real — Supabase externo não fornece sessão de teste

- [x] Criar lista administrativa de pessoas e permissões por área
- [x] Aplicar concessões e bloqueios no servidor e nas páginas
- [x] Proteger administração de acessos e impedir remoção da própria administração
- [x] Testar regras de autorização no banco e bloquear visitantes sem login
- [ ] Verificar concessão e leitura após login real — Supabase externo não fornece sessão de teste

# Velocidade do login

- [x] Antecipar o carregamento dos recursos do reCAPTCHA sem mudar a verificação
- [x] Remover a pausa artificial e o recarregamento no login principal
- [x] Verificar carregamento e bloqueio do formulário sem reCAPTCHA
- [ ] Medir login completo — bloqueado porque este Supabase externo não fornece sessão de teste

# Adaptação da página de atas

- [x] Ajustar grade, abas e rolagem para telas pequenas e grandes
- [x] Ajustar janelas de login, cadastro e edição sem cortes
- [x] Verificar página pública e login em seis tamanhos de tela
- [ ] Verificar cadastro e edição autenticados — bloqueado porque este Supabase externo não fornece sessão de teste

# E-mails de reservas de espaços

- [x] Impedir envios repetidos no auditório e na sala de reuniões
- [x] Proteger o envio contra solicitações duplicadas e testar


- [x] Mapear o sistema de idioma e todas as páginas acessíveis em inglês
- [x] Corrigir traduções incompletas, inconsistentes ou pouco naturais
- [x] Verificar a versão inglesa no navegador em telas desktop e móvel
- [x] Confirmar que a compilação permanece sem erros

# Álbuns de fotos

- [x] Permitir criar eventos e subálbuns sem data
- [x] Abrir o álbum recém-criado para inclusão imediata de fotos
- [x] Permitir legenda e data opcional em cada foto
- [x] Validar tipos, compilação e exibição pública no navegador
- [ ] Validar criação e edição autenticadas — bloqueado porque este Supabase externo não fornece sessão de teste
- [x] Permitir apagar álbuns e fotos com prazo de 10 segundos para desfazer
- [ ] Validar exclusão e desfazer autenticados — bloqueado porque este Supabase externo não fornece sessão de teste

# Abertura Feliz 2027

- [x] Adicionar fogos de artifício e saudação por cinco segundos na página inicial
- [x] Encerrar automaticamente após 10/01/2027 no horário da Bahia
- [x] Verificar animação, encerramento e telas pequenas

# Carregamento da página inicial

- [x] Priorizar capa leve e adiar o vídeo até o carregamento inicial
- [x] Pausar o vídeo fora da tela e evitar início automático em conexões lentas
- [x] Adiar imagens abaixo da capa e o modo de apresentação
- [x] Verificar a página no computador e no celular
- [ ] Comprimir o vídeo original — arquivo recuperado; substituição depende de acesso de envio ao armazenamento

# Reprodução do vídeo do prédio

- [x] Recuperar acesso ao vídeo sem abrir os demais arquivos da pasta
- [x] Substituir endereço vencido por acesso renovado automaticamente
- [x] Manter reprodução manual quando o dispositivo bloqueia o início automático
- [x] Verificar reprodução real no computador e em tela de celular

# Apresentação das notícias

- [x] Reorganizar capas, títulos e controles do destaque na página inicial
- [x] Criar transição suave sem alteração da altura entre notícias
- [x] Verificar enquadramento, navegação e telas pequenas no navegador

# Destaque amplo das notícias

- [x] Dar às notícias uma seção própria larga, com imagem e texto lado a lado
- [x] Manter frase institucional e planeta em uma faixa separada
- [x] Conferir computador, celular e transição suave

# Abertura separada do conteúdo inicial

- [x] Mostrar vídeo sozinho com “Clique para entrar”, mantendo os fogos antes
- [x] Após o clique, retirar o vídeo e mostrar Terra com frase acima das notícias
- [x] Conferir abertura, entrada, notícias e telas pequenas no navegador

# Adaptação da página inicial a diferentes telas

- [x] Ajustar Terra e frase, notícias e controles para telas estreitas
- [x] Ajustar fogos e botão de entrada para celulares na horizontal
- [x] Conferir telas de 320 a 2560 pixels, rotação, ampliação e navegação
