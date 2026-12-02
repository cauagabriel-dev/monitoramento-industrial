# 🏭 Monitoramento Industrial | SENAI

Dashboard web interativo desenvolvido para simular o monitoramento em tempo real de uma linha de produção industrial (extrusora). O sistema acompanha indicadores de desempenho (KPIs), variação térmica, controle operacional e registro de eventos.

<img width="1356" height="684" alt="preview" src="https://github.com/user-attachments/assets/3cfed809-3da2-4c7d-abc3-41cd26847518" />


## 🚀 Funcionalidades

- **Monitoramento de KPIs:** Acompanhamento dinâmico de peças produzidas, temperatura atual da extrusora (°C) e eficiência do processo (%).
- **Gráfico em Tempo Real:** Visualização contínua da variação de temperatura da extrusora utilizando _Chart.js_.
- **Simulação Operacional:**
  - **Simular Produção de Lote:** Incrementa a produção e atualiza o histórico.
  - **Simular Falha Crítica:** Dispara alerta visual e sonoro (via _Web Audio API_) e bloqueia a linha de produção.
  - **Resetar Sistema:** Restaura os parâmetros normais de operação.
- **Log de Eventos:** Histórico cronológico automático de todas as ações, alertas e falhas ocorridas.
- **Exportação de Relatório:** Geração e download de arquivo `.csv` com o histórico de eventos registrados.
- **Modo Automático:** Simula a operação contínua da linha de produção em tempo real.


## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica e SVG para indicador circular)
- **CSS3** (Layout responsivo em Grid/Flexbox e tema Dark Industrial)
- **JavaScript (ES6+)** (Lógica de simulação, manipulação do DOM, Web Audio API e exportação CSV)
- **[Chart.js](https://chartjs.org)** (Renderização do gráfico de linha)
- **[Font Awesome](https://fontawesome.com)** (Ícones da interface)

## 💻 Como Executar o Projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/cauagabriel-dev/monitoramento-industrial.git
   ```
2. Abra a pasta do projeto no **VS Code**.
3. Utilize a extensão **Live Server** (clique com o botão direito em `index.html` > _Open with Live Server_) ou abra o arquivo `index.html` diretamente no navegador.

---

_Projeto desenvolvido para fins educacionais — SENAI._
