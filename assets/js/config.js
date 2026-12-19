/* ==========================================================================
   IPTV Tarefas — configuração editável
   Altere apenas este arquivo para mudar preços ou contato.
   Depois de mudar os preços aqui, rode:  python3 _sources/definir_precos.py
   para propagar os valores no HTML, no FAQ e no JSON-LD.
   ========================================================================== */

window.SITE_CONFIG = {
  brand: "IPTV Tarefas",
  domain: "https://iptv-tarefas.online",

  /* Número de WhatsApp em formato internacional, sem "+" nem espaços.
     Deixe "" para esconder o botão de WhatsApp. */
  whatsapp: "16615413954",

  /* Número como ele aparece escrito no widget. */
  whatsappExibicao: "+1 (661) 541-3954",

  /* Registro dos pedidos no Google Sheets (opcional).
     Cole aqui a URL /exec do App da Web e repita o mesmo TOKEN do Codigo.gs.
     Com o endpoint vazio, nada é enviado: o pedido segue apenas pelo WhatsApp. */
  pedidosEndpoint: "https://script.google.com/macros/s/AKfycbydpkanlBRK3Jlv2trb67rZSVd5J1IhObJ9nTCaSmX0plUsyrPeqc07uBkHWnbqJaf_YA/exec",
  pedidosToken: "troque-este-valor",

  /* Formas de pagamento oferecidas. É apenas uma preferência informada no
     pedido: nenhum pagamento é processado no site. Liste vazia = bloco escondido. */
  formasPagamento: ["Cartão"],

  /* Mensagem já preenchida ao clicar em "Iniciar conversa". */
  mensagemInicial: "Olá! Vim pelo site e gostaria de informações sobre os planos de IPTV.",

  /* E-mail de contato. Deixe "" enquanto não estiver definido. */
  email: "",

  /* Conexões simultâneas.
     "max" = número máximo de conexões no seletor de cada card.
     "multiplicadores[n-1]" = fator aplicado ao preço base para n conexões.
     Os valores abaixo reproduzem a grade usada nos outros sites do portfólio
     (−30 / −35 / −40 / −45 % por conexão adicional). Ajuste se a sua tabela for outra. */
  conexoes: {
    max: 5,
    /* 2026-12-16: pacotes agence-iptv.store — cada conexão extra custa 90 % do preço; total arredondado em ,99 (ver main.js) */
    fatorExtra: 0.9,
    multiplicadores: [1.00, 1.90, 2.80, 3.70, 4.60]
  },

  plans: {
    bronze:    { name: "Plano Bronze",  price: "39,99 €", duration: "12 meses", bonus: true },
    gold:      { name: "Plano Ouro",    price: "49,99 €", duration: "15 meses", bonus: true },
    platinium: { name: "Plano Platina", price: "59,99 €", duration: "15 meses", bonus: true },
    exclusivo: { name: "Plano Exclusivo", price: "84,99 €", duration: "24 meses", bonus: false }
  }
};
