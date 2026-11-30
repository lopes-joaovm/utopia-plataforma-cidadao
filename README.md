# Utopia

**Sua cidade, mais perto.**

O Utopia é um protótipo web de uma plataforma que aproxima cidadãos e prefeitura. A proposta é permitir o registro de problemas urbanos, o acompanhamento das solicitações e a visualização das demandas em um painel institucional.

> **Status:** protótipo acadêmico / demonstração front-end. Não é um serviço público oficial e não envia solicitações reais à prefeitura.

## Prévia do projeto

A interface foi pensada para apresentar dois perfis de acesso:

- **Cidadão:** registra uma ocorrência, informa categoria e bairro e acompanha o protocolo.
- **Prefeitura:** visualiza as ocorrências recebidas e atualiza o status de atendimento.

_As capturas de tela do sistema podem ser adicionadas em `assets/screenshots/`._

## Funcionalidades

- Tela inicial com escolha entre cidadão e prefeitura.
- Acesso demonstrativo ao painel da prefeitura por código.
- Cadastro de ocorrências com título, categoria, bairro e descrição.
- Geração automática de protocolo demonstrativo.
- Acompanhamento das solicitações pelo cidadão.
- Painel institucional com listagem de ocorrências.
- Atualização de status: recebida, em análise, em andamento e concluída.
- Armazenamento local dos registros usando `localStorage`.
- Layout responsivo para diferentes tamanhos de tela.

## Tecnologias

- **HTML5** — estrutura das páginas.
- **CSS3** — identidade visual, componentes e responsividade.
- **JavaScript** — navegação, formulários, atualização de status e armazenamento local.

O projeto não utiliza framework ou banco de dados nesta versão.

## Como executar

Não é necessário instalar dependências.

1. Faça o download do repositório ou clone-o.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em um navegador atualizado.

Opcionalmente, abra a pasta no Visual Studio Code e use a extensão Live Server para visualizar o projeto durante o desenvolvimento.

## Acesso demonstrativo

Na tela inicial, escolha **Sou da prefeitura** e informe:

```text
UTOPIA123
```

Esse código é fixo e serve somente para a apresentação acadêmica.

## Estrutura do repositório

```text
utopia/
├── assets/
│   └── screenshots/
├── docs/
│   └── Relatorio_Utopia.pdf
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

## Limitações desta versão

Este projeto é um protótipo front-end. Portanto:

- Não possui autenticação real ou controle seguro de permissões.
- Não utiliza servidor ou banco de dados remoto.
- Os dados ficam armazenados somente no navegador em que foram cadastrados.
- O código de acesso da prefeitura é público no código-fonte e não deve ser usado como segurança real.
- O campo de imagem está presente na interface, mas o arquivo não é enviado nem armazenado de forma persistente.
- Não existe integração com sistemas oficiais de prefeituras.

## Possíveis melhorias futuras

- Criar uma API e um banco de dados.
- Implementar cadastro e autenticação reais.
- Permitir anexos de imagens com armazenamento adequado.
- Direcionar solicitações conforme município e bairro.
- Criar notificações sobre mudanças no andamento.
- Implementar níveis de acesso e painel administrativo seguro.

## Documentação

O relatório acadêmico está disponível em [`docs/Relatorio_Utopia.pdf`](docs/Relatorio_Utopia.pdf).

---

**Projeto desenvolvido para fins acadêmicos.**
