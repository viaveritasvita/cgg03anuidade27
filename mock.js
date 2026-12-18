/* ============================================================
   mock.js — DADOS FICTÍCIOS PARA O MODO DE TESTE
   Só entra em ação enquanto apiUrl (anuidades-config.js) começar
   com COLE_. Imita as respostas do Apps Script para dar para ver
   as telas da página e do painel sem planilha.
   Todos os nomes, telefones e e-mails abaixo são INVENTADOS.
   Senha fictícia do painel no modo de teste: teste
   ============================================================ */
(function () {
  'use strict';

  const LS_KEY = ((typeof ANUIDADES_CONFIG !== 'undefined' && ANUIDADES_CONFIG.id) || 'cgg03anuidade27') + '.mock';
  const SENHA = 'teste';
  const DICA = 'Dados fictícios: digite um nome (ex.: Augusto) e toque nele, ou use os códigos CGGA22 (em aberto), CGGD55 (Pix gerado), CGGB33 (pagamento informado) ou CGGC44 (confirmado)';

  const INICIAL = [
    // Capítulo Ganso e a Grelha nº 03 (CGG03): todos fictícios
    { 'Código': 'CGGA22', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Augusto Exemplo Lima', 'WhatsApp': '5500900000001', 'E-mail': 'augusto@exemplo.invalid', 'Valor (R$)': 100, 'Status': 'Em aberto' },
    { 'Código': 'CGGB33', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Bernardo Teste Rocha', 'WhatsApp': '5500900000002', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Pagamento informado', 'Centavos de identificação': 0.37, 'Valor do Pix (R$)': 100.37, 'Pagamento informado em': '2026-12-11T13:20:00.000Z', 'Titular da conta do Pix': 'O próprio irmão', 'Banco do Pix': 'Banco Fictício' },
    { 'Código': 'CGGC44', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Caio Modelo Souza', 'WhatsApp': '5500900000003', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Confirmado', 'Centavos de identificação': 0.12, 'Valor do Pix (R$)': 100.12, 'Confirmado em': '2026-12-05T15:00:00.000Z', 'Observação do tesoureiro': 'Conferido no extrato' },
    { 'Código': 'CGGD55', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Davi Amostra Pereira', 'WhatsApp': '5500900000004', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Pix gerado', 'Centavos de identificação': 0.58, 'Valor do Pix (R$)': 100.58, 'Pix gerado em': '2026-12-12T10:00:00.000Z' },
    { 'Código': 'CGGE66', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Elias Fictício Martins', 'WhatsApp': '5500900000005', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Isento', 'Observação do tesoureiro': 'Isenção de teste' },
    { 'Código': 'CGGF77', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Fábio Ensaio Duarte', 'WhatsApp': '5500900000006', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Em aberto' },
    { 'Código': 'CGGG88', 'Oficina': 'CGG03', 'Referência': 'Anuidade 2027', 'Nome': 'Gilberto Amostra Reis', 'WhatsApp': '', 'E-mail': '', 'Valor (R$)': 100, 'Status': 'Em aberto', 'Observação do tesoureiro': 'Sem WhatsApp (teste)' },
  ];

  const CAB = ['Código', 'Oficina', 'Referência', 'Nome', 'WhatsApp', 'E-mail', 'Valor (R$)',
    'Centavos de identificação', 'Valor do Pix (R$)', 'Status', 'Pix gerado em',
    'Pagamento informado em', 'Confirmado em', 'Última cobrança em', 'Titular da conta do Pix',
    'Banco do Pix', 'Comprovante', 'Observação do tesoureiro', 'Último acesso em', 'Acessos', 'Entrou por'];

  /* Prévia local com a carga real (_tmp\\anuidades27_carga). Só no localhost: publicado, o
     arquivo não existe no site e valem os dados fictícios acima. Nenhum dado real fica aqui. */
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? cargaLocal() : null;
  function cargaLocal() {
    try {
      const x = new XMLHttpRequest();
      x.open('GET', '../anuidades27_carga/carga_membros_CGG03.csv', false);
      x.send();
      if (x.status !== 200) return null;
      const linhas = x.responseText.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim()).map(csvLinha);
      const cab = linhas.shift();
      const AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
      return linhas.map((l, i) => {
        const o = {}; cab.forEach((h, j) => { o[h] = l[j] || ''; });
        let c = ''; let n = (i + 1) * 7919 + 104729;
        for (let k = 0; k < 6; k++) { c += AL[n % AL.length]; n = Math.floor(n / AL.length) + (i + 3) * 31; }
        return { 'Código': c, 'Oficina': o['Oficina'], 'Referência': o['Referência'], 'Nome': o['Nome'], 'WhatsApp': o['WhatsApp'],
          'E-mail': o['E-mail'], 'Valor (R$)': Number(o['Valor (R$)']) || '', 'Status': o['Status'] || 'Em aberto', 'Observação do tesoureiro': o['Observação'] };
      });
    } catch (e) { return null; }
  }
  function csvLinha(l) {
    const out = []; let cur = '', q = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === ',') { out.push(cur); cur = ''; } else cur += ch;
    }
    out.push(cur); return out;
  }
  const CHAVE_LS = LOCAL ? LS_KEY + 'local' : LS_KEY;

  function carregar() {
    try { const v = localStorage.getItem(CHAVE_LS); if (v) return JSON.parse(v); } catch (e) { /* segue */ }
    return (LOCAL || INICIAL).map((r) => { const o = {}; CAB.forEach((h) => { o[h] = r[h] !== undefined ? r[h] : ''; }); return o; });
  }
  function salvar(rows) { try { localStorage.setItem(CHAVE_LS, JSON.stringify(rows)); } catch (e) { /* segue */ } }
  const achar = (rows, c) => rows.find((r) => r['Código'] === String(c || '').toUpperCase());
  const agora = () => new Date().toISOString();
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  const espera = (v) => new Promise((ok) => setTimeout(() => ok(v), 250));

  function get(q) {
    const rows = carregar();
    if (q.acao === 'membro') {
      const r = achar(rows, q.cod || q.c);
      if (!r) return espera({ ok: false });
      r['Último acesso em'] = agora(); r['Acessos'] = (Number(r['Acessos']) || 0) + 1;
      r['Entrou por'] = q.via === 'nome' ? 'Nome' : 'Link';
      salvar(rows);
      const base = Number(r['Valor (R$)']) || null;
      return espera({ ok: true, membro: {
        codigo: r['Código'], primeiroNome: String(r['Nome']).split(/\s+/)[0], oficina: r['Oficina'],
        referencia: r['Referência'], valor: base, centavos: Math.round((Number(r['Centavos de identificação']) || 0) * 100),
        valorPix: Number(r['Valor do Pix (R$)']) || null, status: r['Status'], comprovante: !!r['Comprovante'],
      } });
    }
    if (q.acao === 'buscar') {
      const partes = norm(q.q).split(' ').filter(Boolean);
      if (partes.join('').length < 3) return espera({ ok: false, erro: 'curto' });
      const ach = rows.filter((r) => { const ws = norm(r['Nome']).split(' '); return partes.every((p) => ws.some((w) => w.indexOf(p) === 0)); });
      if (ach.length > 8) return espera({ ok: true, muitos: true, opcoes: [] });
      return espera({ ok: true, opcoes: ach.map((r) => ({ codigo: r['Código'], rotulo: r['Nome'] })) });
    }
    if (q.acao === 'listar') {
      if (q.chave !== SENHA) return espera({ ok: false, erro: 'senha incorreta' });
      return espera({ ok: true, membros: rows, atualizado: agora() });
    }
    return espera({ ok: true, servico: 'Anuidades 2027 (modo de teste)' });
  }

  function post(d) {
    const rows = carregar();
    const painel = ['confirmar', 'isentar', 'reabrir', 'cobrado'];
    if (painel.indexOf(d.acao) >= 0) {
      if (d.chave !== SENHA) return espera({ ok: false, erro: 'senha incorreta' });
      const feitos = [];
      (d.itens || []).forEach((it) => {
        const r = achar(rows, it.codigo);
        if (!r) return;
        if (d.acao === 'confirmar') { r['Status'] = 'Confirmado'; r['Confirmado em'] = agora(); }
        if (d.acao === 'isentar') { r['Status'] = 'Isento'; }
        if (d.acao === 'reabrir') { r['Status'] = 'Em aberto'; r['Confirmado em'] = ''; }
        if (d.acao === 'cobrado') { r['Última cobrança em'] = agora(); }
        if (it.obs) r['Observação do tesoureiro'] = String(it.obs).slice(0, 300);
        feitos.push(it.codigo);
      });
      salvar(rows);
      return espera({ ok: true, feitos });
    }
    const r = achar(rows, d.codigo);
    if (!r) return espera({ ok: false, erro: 'código não encontrado' });
    if (d.acao === 'registrar') {
      if (['Confirmado', 'Isento', 'A confirmar'].indexOf(r['Status']) >= 0) return espera({ ok: false, erro: 'situação não permite Pix', status: r['Status'] });
      const base = Number(r['Valor (R$)']) || Number(d.valorBase) || 0;
      if (!base) return espera({ ok: false, erro: 'valor a definir' });
      let cent = Math.round((Number(r['Centavos de identificação']) || 0) * 100);
      if (!cent) cent = 1 + Math.floor(Math.random() * 99);
      r['Valor (R$)'] = base;
      r['Centavos de identificação'] = cent / 100;
      r['Valor do Pix (R$)'] = Math.round((base + cent / 100) * 100) / 100;
      if (r['Status'] === 'Em aberto') r['Status'] = 'Pix gerado';
      if (!r['Pix gerado em']) r['Pix gerado em'] = agora();
      r['Titular da conta do Pix'] = d.pagadorOutro ? d.pagador : 'O próprio irmão';
      r['Banco do Pix'] = d.bancoPagador || '';
      salvar(rows);
      return espera({ ok: true, centavos: cent, valor: r['Valor do Pix (R$)'] });
    }
    if (d.acao === 'pago' || d.acao === 'comprovante') {
      if (d.acao === 'comprovante') r['Comprovante'] = 'https://drive.google.com/ (arquivo de teste)';
      if (['Confirmado', 'Isento'].indexOf(r['Status']) < 0) { r['Status'] = 'Pagamento informado'; r['Pagamento informado em'] = agora(); }
      salvar(rows);
      return espera({ ok: true });
    }
    return espera({ ok: false, erro: 'ação desconhecida' });
  }

  window.ANUIDADES_MOCK = {
    senha: SENHA, dica: LOCAL ? 'Prévia local com a lista real de membros (só neste computador); digite um nome' : DICA, get, post,
    zerar() { try { localStorage.removeItem(CHAVE_LS); } catch (e) { /* segue */ } },
  };
})();
