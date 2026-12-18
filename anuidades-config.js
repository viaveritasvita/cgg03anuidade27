/* ============================================================
   anuidades-config.js · TUDO O QUE SE EDITA NO SITE DE ANUIDADES
   Capítulo Ganso e a Grelha nº 03 (CGG03) · Sorriso/MT
   Repositório: viaveritasvita/cgg03anuidade27
   Endereço público: https://cgg03.vvv.app.br/anuidade/

   ATENÇÃO: repositório PÚBLICO.
   - Nenhum nome, telefone ou e-mail de irmão aqui. Os dados dos
     membros ficam só na planilha (aba Membros).
   - Use só chave Pix ALEATÓRIA.
   - Tudo que começa com COLE_ conta como "não configurado":
     sem Pix completo a página não gera QR Code; sem WhatsApp os
     botões de WhatsApp somem.
   ============================================================ */

const ANUIDADES_CONFIG = {
  /* Identificador do site: prefixo do localStorage e do cache do sw.js.
     Não repetir em outro site (os repositórios dividem a origem github.io). */
  id: 'cgg03anuidade27',

  /* URL /exec do Apps Script da planilha de anuidades do CGG03.
     Enquanto começar com COLE_, a página e o painel rodam em MODO DE
     TESTE com os dados fictícios de mock.js. */
  apiUrl: 'https://script.google.com/macros/s/AKfycbyux1vTXl-bCWL73vEcCZhyCGyCECpEdZ0cahjZWuaoFpLubPyJfGlE14-regxrELqu/exec',

  /* Endereço público usado no link pessoal da mensagem de cobrança
     (https://cgg03.vvv.app.br/anuidade/?c=CODIGO).
     Vazio: usa o endereço da própria página. */
  urlPublica: 'https://cgg03.vvv.app.br/anuidade/',

  oficinas: {
    CGG03: {
      sigla: 'CGG03',
      nome: 'Capítulo Ganso e a Grelha nº 03',
      nomeCurto: 'Capítulo Ganso e a Grelha',
      ordem: 'Sagrado Arco Real',
      oriente: 'Sorriso/MT',
      brasao: 'assets/brasao-cgg03.png',
      tratamento: 'Companheiro',          // "Prezado Companheiro Fulano"
      /* carmesim (Zorobabel), púrpura (Ageu), azul do timbrado (Josué) */
      cores: {
        escuro: '#1F3A7A', medio: '#2A4C96', profundo: '#162B5C', fundo: '#0C1A3D',
        acento: '#9B1B30', acento2: '#5B2C83',
      },
      pix: {
        chave: '493f6b60-7dc7-4ce9-a51f-be76fa2b9275', // aleatória, conta do Comp. Antônio Rodrigo Soares (Rogério, 13/12/2026)
        nome: 'ANTONIO RODRIGO SOARES',  // até 25 letras, sem acento, como está no banco
        cidade: 'SORRISO',                // vai só dentro do código Pix
        banco: 'Banco Inter',
        titular: 'ANTONIO RODRIGO SOARES',  // como aparece em "Favorecido"
      },
      tesoureiro: {
        nome: 'Roni Alex Silva Schu',     // aparece na assinatura da mensagem
        whatsapp: '5566999050812',       // 55 + DDD + número, só dígitos
      },
      /* Uma entrada por cobrança (a "Referência" da planilha).
         Para uma nova chamada de capital, acrescente outra entrada com
         a mesma estrutura, ex.: 'Chamada de capital 2027': { ... }. */
      cobrancas: {
        'Anuidade 2027': {
          valorBRL: 100,                  // valor do Pix em reais (null = a confirmar, sem Pix)
          valorExibido: 'R$ 100,00',      // como o valor aparece na página
          prazo: '2026-12-31',            // AAAA-MM-DD; vencido, mostra "em atraso desde"
          texto: 'Para onde vai: R$ 50,00 são a capitação anual do Companheiro ao Supremo Grande Capítulo, recolhida pelo Capítulo. Os outros R$ 50,00 ficam com o Capítulo, que deles paga ao Supremo a capitação anual do próprio Capítulo (R$ 900,00) e as suas despesas. Valores do Supremo pela Resolução nº 001/2025-2026.',
          composicao: 'Para onde vai: R$ 50,00 são a capitação anual de cada Companheiro ao Supremo Grande Capítulo. Os outros R$ 50,00 ficam com o Capítulo, que deles paga ao Supremo a capitação anual do Capítulo (R$ 900,00) e as suas despesas.',
        },
        'Anuidade 2026': {
          valorBRL: 260,                  // R$ 100 fixos + R$ 160 extraordinária (deliberação de 11/04/2026)
          valorExibido: 'R$ 260,00',
          prazo: '',                      // sem data na página
          texto: 'Anuidade 2026 (R$ 100,00 + R$ 160,00 extraordinária, deliberação de 11/04/2026) sem pagamento registrado pela Tesouraria. Se tiver dúvida, ou se já pagou e o pagamento não foi processado, fale com o Tesoureiro antes de pagar.',
        },
      },
      /* Mensagem de cobrança do painel. Campos: {tratamento} {primeiroNome}
         {nome} {referencia} {valor} {prazo} {situacaoPrazo} {link} {codigo}
         {oficina} {tesoureiro} {assinatura}
         ({assinatura} = nome do tesoureiro + "Tesoureiro"; sem nome, "Tesouraria do ...") */
      mensagem:
        'Prezado {tratamento} {primeiroNome},\n\n'
        + 'Saudações fraternas. Consta em aberto a sua {referencia} no {oficina}, no valor de {valor} ({situacaoPrazo}).\n\n'
        + '{composicao}'
        + 'Para pagar por Pix, use o seu link pessoal:\n{link}\n\n'
        + 'Se já pagou, desconsidere esta mensagem ou envie o comprovante pelo mesmo link.\n\n'
        + 'Fraternalmente,\n{assinatura}',
    },
  },

  /* Cobrança usada quando a planilha não informar a referência. */
  referenciaPadrao: 'Anuidade 2027',
};
