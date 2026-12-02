let totalPecas = 12754;
let temperatura = 65.0;
let eficiencia = 98;
let falhaAtiva = false;
let loteNum = 454;
let modoAutomaticoAtivo = false;
let intervaloAutomatico = null;
const historicoLogsCSV = [];

const ctx = document.getElementById("graficoProducao").getContext("2d");
const gradient = ctx.createLinearGradient(0, 0, 0, 300);
gradient.addColorStop(0, "rgba(0, 170, 255, 0.35)");
gradient.addColorStop(1, "rgba(0, 170, 255, 0.0)");

const labelsHorarios = [
  "14:00",
  "14:05",
  "14:10",
  "14:15",
  "14:20",
  "14:25",
  "14:30",
  "14:35",
  "14:40",
  "14:45",
];
const dadosTemperatura = [64, 65, 64.5, 65.2, 65, 66, 65.5, 65.8, 65.2, 65.0];

const grafico = new Chart(ctx, {
  type: "line",
  data: {
    labels: labelsHorarios,
    datasets: [
      {
        label: "Temperatura (°C)",
        data: dadosTemperatura,
        borderColor: "#00a8ff",
        borderWidth: 2,
        backgroundColor: gradient,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#00a8ff",
        pointBorderColor: "#ffffff",
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        min: 50,
        max: 100,
        grid: { color: "#1a2230" },
        ticks: { color: "#627284", stepSize: 10 },
      },
      x: {
        grid: { color: "#1a2230" },
        ticks: { color: "#627284" },
      },
    },
  },
});

function tocarAlertaEmergencia() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {
    console.log("Áudio indisponível:", e);
  }
}

function atualizarInterface() {
  document.getElementById("total-pecas").innerText =
    totalPecas.toLocaleString("pt-BR");
  document.getElementById("temp-maquina").innerText =
    temperatura.toFixed(1) + " °C";
  document.getElementById("eficiencia").innerText = eficiencia + "%";
}

function getHorarioAtual() {
  const agora = new Date();
  const h = String(agora.getHours()).padStart(2, "0");
  const m = String(agora.getMinutes()).padStart(2, "0");
  const s = String(agora.getSeconds()).padStart(2, "0");
  return `[${h}:${m}:${s}]`;
}

function adicionarLog(mensagem) {
  const hora = getHorarioAtual();
  const lista = document.getElementById("lista-logs");
  const novoItem = document.createElement("li");

  novoItem.innerHTML = `<span class="time">${hora}</span> ${mensagem}`;
  lista.insertBefore(novoItem, lista.firstChild);

  const textoLimpo = mensagem.replace(/<[^>]*>?/gm, "");
  historicoLogsCSV.push({ Horario: hora, Evento: textoLimpo });
}

function produzirLote() {
  if (falhaAtiva) {
    adicionarLog(
      "<span style='color: #e74c3c;'>[ERRO]: Linha parada por falha crítica. Resete o sistema!</span>",
    );
    tocarAlertaEmergencia();
    return;
  }

  const incrementoPecas = Math.floor(Math.random() * 50) + 20;
  totalPecas += incrementoPecas;
  temperatura = parseFloat((64.5 + Math.random() * 1.5).toFixed(1));

  atualizarGrafico(temperatura);
  atualizarInterface();
  adicionarLog(
    `Lote #${loteNum} concluído com sucesso (+${incrementoPecas} peças).`,
  );
  loteNum++;
}

function simularFalha() {
  falhaAtiva = true;
  temperatura = 95.5;
  eficiencia = 45;

  const statusEl = document.getElementById("status-linha");
  statusEl.innerText = "STATUS: ALERTA CRÍTICO - SOBREAQUECIMENTO";
  statusEl.className = "status-badge erro";

  tocarAlertaEmergencia();
  atualizarGrafico(95.5);
  atualizarInterface();
  adicionarLog(
    "<span style='color: #e74c3c; font-weight: bold;'>Alerta: Temperatura Extrusora elevada (95.5 °C).</span>",
  );
}

function resetarSistema() {
  falhaAtiva = false;
  temperatura = 65.0;
  eficiencia = 98;

  const statusEl = document.getElementById("status-linha");
  statusEl.innerText = "STATUS: OPERAÇÃO NORMAL";
  statusEl.className = "status-badge ok";

  atualizarGrafico(65.0);
  atualizarInterface();
  adicionarLog(
    "Sistema reiniciado e estabilizado: <span class='highlight-ok'>OK</span>.",
  );
}

function atualizarGrafico(novaTemp) {
  const agora = new Date();
  const h = String(agora.getHours()).padStart(2, "0");
  const m = String(agora.getMinutes()).padStart(2, "0");
  const s = String(agora.getSeconds()).padStart(2, "0");
  const horaFormatada = `${h}:${m}:${s}`;

  grafico.data.labels.shift();
  grafico.data.labels.push(horaFormatada);
  grafico.data.datasets[0].data.shift();
  grafico.data.datasets[0].data.push(novaTemp);
  grafico.update();
}

setInterval(() => {
  if (!falhaAtiva) {
    temperatura += Math.random() * 0.8 - 0.4;
    if (temperatura < 63.0) temperatura = 63.0;
    if (temperatura > 68.0) temperatura = 68.0;

    totalPecas += Math.floor(Math.random() * 3);
    atualizarGrafico(temperatura);
    atualizarInterface();
  }
}, 3000);

function exportarRelatorioCSV() {
  let csvContent = "data:text/csv;charset=utf-8,Horario;Evento\n";
  historicoLogsCSV.forEach((row) => {
    csvContent += `${row.Horario};${row.Evento}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute(
    "download",
    `Relatorio_Producao_SENAI_${new Date().toISOString().slice(0, 10)}.csv`,
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function alternarModoAutomatico() {
  const btnAuto = document.getElementById("btn-auto");

  if (falhaAtiva) {
    adicionarLog(
      "<span style='color: #e74c3c;'>[ERRO]: Resete o sistema antes de ativar o Modo Automático!</span>",
    );
    tocarAlertaEmergencia();
    return;
  }

  modoAutomaticoAtivo = !modoAutomaticoAtivo;

  if (modoAutomaticoAtivo) {
    btnAuto.innerHTML =
      'Modo Automático: ON <i class="fa-solid fa-pause btn-icon"></i>';
    btnAuto.style.backgroundColor = "#f39c12";
    adicionarLog(
      "<span style='color: #2ecc71;'>[AUTO]: Linha de produção em operação contínua.</span>",
    );

    intervaloAutomatico = setInterval(() => {
      if (falhaAtiva) {
        pararModoAutomatico();
        return;
      }

      // Incrementa peças e oscila temperatura realisticamente
      totalPecas += Math.floor(Math.random() * 15) + 10;
      const variacao = Math.random() * 1.6 - 0.7;
      temperatura = Math.min(72, Math.max(62, temperatura + variacao));

      // Atualiza gráfico em tempo real
      const agora = new Date();
      const horaMinuto = `${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}:${String(agora.getSeconds()).padStart(2, "0")}`;

      labelsHorarios.push(horaMinuto);
      dadosTemperatura.push(Number(temperatura.toFixed(1)));

      if (labelsHorarios.length > 10) {
        labelsHorarios.shift();
        dadosTemperatura.shift();
      }

      grafico.update();
      atualizarInterface();
    }, 2000);
  } else {
    pararModoAutomatico();
    adicionarLog("[AUTO]: Modo automático pausado pelo operador.");
  }
}

function pararModoAutomatico() {
  modoAutomaticoAtivo = false;
  clearInterval(intervaloAutomatico);
  const btnAuto = document.getElementById("btn-auto");
  if (btnAuto) {
    btnAuto.innerHTML =
      'Modo Automático: OFF <i class="fa-solid fa-play btn-icon"></i>';
    btnAuto.style.backgroundColor = "#2ecc71";
  }
}
