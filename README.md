## Data Atlas 🌍
O <strong> Data Atlas </strong> é um projeto voltado para o gerenciamento e visualização de dados geográficos e demográficos, como continentes, países e cidades.
O objetivo é criar uma aplicação completa (frontend + backend) para consulta e cadastro dessas informações, promovendo organização e acesso eficiente aos dados. <br>

---

### 🛠️ Funcionalidades

- **Cadastro de Continentes**: Permite criar, visualizar, atualizar e excluir Continentes.
- **Cadastro de Países**: Permite criar, visualizar, atualizar e excluir Países. Cada país está vinculado a um continente.
- **Cadastro de Cidades**: Permite criar, visualizar, atualizar e excluir Cidades. Cada cidade está vinculada a um país. 
- **Integração com APIs Externas**: Integração com APIs para fornecer dados como informações de países, moedas, clima, e mapas.

---

### 🖥️ Frontend

Tecnologias: <br>
- React
- TypeScript
- Vite
- Axios

▶️ Como executar: 

1. Acesse a pasta 
```bash
cd frontend
```

2. Instale as dependências

```bash
npm install
```

3. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

4. Disponível em:

```
http://localhost:5173
```

---

### ⚙️ Backend

Tecnologias: <br>
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL

▶️ Como executar:

1. Acesse a pasta 
```bash
cd backend
```

2. Instale as dependências

```bash
npm install
```

3. Configure as variavéis de ambiente

```bash
Crie um arquivo .env e adicione:
DATABASE_URL="postgresql://usuario:senha@localhost:5432/data_atlas"
PORT=4000
```

4. Gere o client do prisma
```bash
npx prisma generate
```

5. Rode as migrações no banco
```bash
npx prisma migrate dev --name init
```

6. Inicie o servidor
```bash
npm run dev
```

---

### APIs Externas 🌐
- **REST Countries API**: Fornece informações sobre nome, moeda e bandeira.
- **Leaflet**: Biblioteca para criação de mapas interativos e visualizações geográficas.


