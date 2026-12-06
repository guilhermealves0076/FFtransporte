const formOrcamento = document.getElementById('form-orcamento');

const tipoColetaSelect = document.getElementById('tipo-coleta');
const detalhesColetaContainer = document.getElementById('detalhes-coleta-container');
const grupoColetaCasa = document.getElementById('grupo-coleta-casa');
const grupoColetaPredio = document.getElementById('grupo-coleta-predio');

const tipoEntregaSelect = document.getElementById('tipo-entrega');
const detalhesEntregaContainer = document.getElementById('detalhes-entrega-container');
const grupoEntregaCasa = document.getElementById('grupo-entrega-casa');
const grupoEntregaPredio = document.getElementById('grupo-entrega-predio');

tipoColetaSelect.addEventListener('change', function () {
  const valor = this.value;
  detalhesColetaContainer.classList.remove('hidden');
  grupoColetaCasa.style.display = 'none';
  grupoColetaPredio.style.display = 'none';

  document.getElementById('num-casa-coleta').required = false;
  document.getElementById('torre-coleta').required = false;
  document.getElementById('ap-coleta').required = false;

  if (valor === 'Casa') {
    grupoColetaCasa.style.display = 'block';
    document.getElementById('num-casa-coleta').required = true;
  } else if (valor === 'Prédio') {
    grupoColetaPredio.style.display = 'block';
    document.getElementById('torre-coleta').required = true;
    document.getElementById('ap-coleta').required = true;
  } else {
    detalhesColetaContainer.classList.add('hidden');
  }
});

tipoEntregaSelect.addEventListener('change', function () {
  const valor = this.value;
  detalhesEntregaContainer.classList.remove('hidden');
  grupoEntregaCasa.style.display = 'none';
  grupoEntregaPredio.style.display = 'none';

  document.getElementById('num-casa-entrega').required = false;
  document.getElementById('torre-entrega').required = false;
  document.getElementById('ap-entrega').required = false;

  if (valor === 'Casa') {
    grupoEntregaCasa.style.display = 'block';
    document.getElementById('num-casa-entrega').required = true;
  } else if (valor === 'Prédio') {
    grupoEntregaPredio.style.display = 'block';
    document.getElementById('torre-entrega').required = true;
    document.getElementById('ap-entrega').required = true;
  } else {
    detalhesEntregaContainer.classList.add('hidden');
  }
});

function validarEnderecoValido(texto) {
  const padraoLogradouro = /(rua|r\.|av|avenida|alameda|estrada|rodovia|travessa|praça|largo|vila|jd|jardim)/i;
  return padraoLogradouro.test(texto) && texto.trim().length >= 6;
}

formOrcamento.addEventListener('submit', function (event) {
  event.preventDefault();

  const nomeCliente = document.getElementById('nome-cliente').value.trim();
  const telCliente = document.getElementById('tel-cliente').value.trim();
  const emailCliente = document.getElementById('email-cliente').value.trim();
  const ruaColeta = document.getElementById('local-coleta').value.trim();
  const ruaEntrega = document.getElementById('local-entrega').value.trim();

  if (!validarEnderecoValido(ruaColeta)) {
    alert('Por favor, informe um endereço válido para a retirada (Ex: Rua..., Avenida..., Estrada...).');
    document.getElementById('local-coleta').focus();
    return;
  }

  if (!validarEnderecoValido(ruaEntrega)) {
    alert('Por favor, informe um endereço válido para o destino (Ex: Rua..., Avenida..., Estrada...).');
    document.getElementById('local-entrega').focus();
    return;
  }

  const tipoColeta = tipoColetaSelect.value;
  let complementoColeta = '';
  if (tipoColeta === 'Casa') {
    complementoColeta = ` - Casa Nº ${document.getElementById('num-casa-coleta').value.trim()}`;
  } else if (tipoColeta === 'Prédio') {
    complementoColeta = ` - Torre: ${document.getElementById('torre-coleta').value.trim()}, Porta/Ap: ${document.getElementById('ap-coleta').value.trim()}`;
  }
  const localColetaCompleto = ruaColeta + complementoColeta;

  const tipoEntrega = tipoEntregaSelect.value;
  let complementoEntrega = '';
  if (tipoEntrega === 'Casa') {
    complementoEntrega = ` - Casa Nº ${document.getElementById('num-casa-entrega').value.trim()}`;
  } else if (tipoEntrega === 'Prédio') {
    complementoEntrega = ` - Torre: ${document.getElementById('torre-entrega').value.trim()}, Porta/Ap: ${document.getElementById('ap-entrega').value.trim()}`;
  }
  const localEntregaCompleto = ruaEntrega + complementoEntrega;

  const descMercadoria = document.getElementById('desc-mercadoria').value.trim();
  const qtdMercadoria = document.getElementById('qtd-mercadoria').value.trim();

  const numeroWhatsApp = '5511966937729';
  const textoMensagem = encodeURIComponent(
    `Olá, FF Transporte! Gostaria de solicitar um orçamento.\n\n` +
    `*--- DADOS DO CLIENTE ---*\n` +
    `• Nome: ${nomeCliente}\n` +
    `• Telefone: ${telCliente}\n` +
    `• E-mail: ${emailCliente}\n\n` +
    `*--- DADOS DA LOGÍSTICA ---*\n` +
    `• Retirada: ${localColetaCompleto} (${tipoColeta})\n` +
    `• Entrega: ${localEntregaCompleto} (${tipoEntrega})\n\n` +
    `*--- MERCADORIA ---*\n` +
    `• O que é: ${descMercadoria}\n` +
    `• Quantidade/Detalhes: ${qtdMercadoria}`
  );

  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoMensagem}`;
  window.open(urlWhatsApp, '_blank');
});