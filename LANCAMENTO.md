# Lançamento: Anuidade 2027 do CGG03

Capítulo Ganso e a Grelha nº 03. Site próprio, planilha própria, Apps Script próprio.

| O quê | Endereço |
|---|---|
| Repositório | `viaveritasvita/cgg03anuidade27` (público) |
| GitHub Pages | `https://viaveritasvita.github.io/cgg03anuidade27/` |
| Endereço VVV (espelho do Pages) | `https://cgg03.vvv.app.br/anuidade/` e `https://cgg03.viaveritasvita.org/anuidade/` |
| Link pessoal do irmão | `https://cgg03.vvv.app.br/anuidade/?c=CODIGO` |
| Painel do Tesoureiro | `.../anuidade/painel.html` (senha) |

O site só usa caminhos relativos: funciona em qualquer subcaminho. Nenhum nome, telefone ou e-mail de irmão fica no repositório; eles moram só na planilha.

## Passos (uma vez)

1. Planilha: criar a planilha Google "Anuidade 2027 · CGG03", na conta que vai guardar os comprovantes.
2. Apps Script: Extensões, Apps Script. Colar `planilha\AppsScript-anuidades.gs` inteiro. Trocar `CHAVE_PAINEL` pela senha do painel do CGG03 (fica só ali). Salvar.
3. Rodar `configurar` (Executar). A autorização do Google é clique do Rogério. Cria as abas Membros, Importar e Resumo e a pasta "Comprovantes · Anuidade 2027 · CGG03".
4. Carga: rodar `python gerar_csv.py` em `C:\_Trestleboard\_tmp\anuidades27_carga\`. Na aba Importar, Arquivo, Importar, Fazer upload de `carga_membros_CGG03.csv`, "Substituir a página atual". Menu Anuidades, "Importar membros". Conferir: 41 membros, todos Em aberto (um com telefone a conferir, ver a coluna Observação).
5. Publicar: Implantar, Nova implantação, App da Web. Executar como: eu. Acesso: qualquer pessoa. Copiar a URL `/exec`.
6. Config (`anuidades-config.js`): colar a URL em `apiUrl` e preencher os `COLE_`: `pix.chave` (só chave aleatória), `pix.nome` (até 25 letras, sem acento), `pix.banco`, `pix.titular`, `tesoureiro.nome`, `tesoureiro.whatsapp` (55 + DDD + número). Enquanto `apiUrl` começar com `COLE_`, o site roda em modo de teste com `mock.js`.
7. GitHub: criar o repositório público `viaveritasvita/cgg03anuidade27`, subir o conteúdo desta pasta (nada da pasta de carga) e ativar o Pages (Settings, Pages, branch `main`, pasta raiz).
8. VVV: apontar `cgg03.vvv.app.br/anuidade/` (e `cgg03.viaveritasvita.org/anuidade/`) para o Pages acima. O link da mensagem de cobrança sai de `urlPublica` no config; se o endereço mudar, trocar ali.
9. Teste final: entrar no painel, "Copiar mensagem" no próprio nome e abrir o link.

## Cobrar (Tesoureiro)

Painel, senha, "Cobrar todos em aberto", depois "Abrir o próximo no WhatsApp" um a um. Quem pagar aparece como "Pagamento informado"; conferir no extrato pelo valor com centavos e clicar em "Confirmar".

## Depois

- Prazo: 31/12/2026 (`prazo` no config). Valor: R$ 100,00.
- Mudou código ou config: subir o `CACHE` em `sw.js` (`cgg03-anuidade27-v2`, ...).
- Teste local: `python -m http.server 8731` na pasta-mãe e abrir `http://127.0.0.1:8731/anuidades27_cgg03/?c=CGGA22`. Painel de teste: senha fictícia `teste`.

## Entrada por nome e acompanhamento (13/12/2026)

- Endereço geral: o irmão digita o nome (3 letras ou mais), escolhe o seu na lista e cai direto na cobrança. Decisão do Rogério: o link só circula entre os membros, então a lista mostra o nome completo.
- Link pessoal (`?c=CODIGO`) continua para a cobrança individual na mensagem do Tesoureiro.
- Cada entrada grava na planilha: Último acesso em, Acessos, Entrou por (Nome ou Link). No painel aparece "acessou dd/mm pelo nome" ou "não acessou".
- Painel: botão "Relatório para o grupo" copia a lista de quem pagou, por nome, e o resto em números.
- Planilha já existente: rodar Anuidades > Configurar abas de novo para criar as 3 colunas novas.

## No ar (17/12/2026)

- Publicado com OK do Rogério (16/12/2026): `https://cgg03.vvv.app.br/anuidade/` e `https://cgg03.viaveritasvita.org/anuidade/` (GitHub Pages do repositório viaveritasvita `cgg03anuidade27`, servido pelo proxy `SITE_EXTERNO` do portal VVV, Worker versão fa0f6d98).
- Planilha no Google do Rogério: https://docs.google.com/spreadsheets/d/1uOPF50LCRidEXfXNSKllKqAw2wbfqgxy2s4LasWkEng/edit
- Apps Script: https://script.google.com/d/1Ds0Zs3M-4fLY2LMsbBRcSa-RpRSfS-yzijXQJSkrCL20-1NHuUHgGRyi/edit (projeto local em `_tmp\anuidades27_planilhas\cgg03`, enviado com `clasp push -f`). Implantação `AKfycbyux1vTXl-bCWL73vEcCZhyCGyCECpEdZ0cahjZWuaoFpLubPyJfGlE14-regxrELqu`, versão 1. Mudou o Code.gs: `clasp push -f` e nova versão na mesma implantação.
- Carga pelo `instalar`, rodado pelo Rogério em 17/12/2026: 41 Companheiros, R$ 100, em aberto. O Carga.gs saiu do script e foi para `_lixeira\anuidades27_carga_gs`.
- Pix: chave aleatória de Antônio Rodrigo Soares (Banco Inter). Mensagem assinada pelo Tesoureiro Roni Alex Silva Schu (Rogério, 17/12/2026).
- Senha do painel: só em `_tmp\anuidades27_planilhas\SENHAS_PAINEL.txt` e no script.
- WhatsApp do Tesoureiro no config em 17/12/2026, com OK do Rogério (número do contato no WhatsApp); botão de comprovante ativo.
- 18/12/2026: o site consultava o código no parâmetro `c`, reservado pelo Google no /exec (o Apps Script devolvia página de erro e o site dizia "não foi possível consultar"); passou a `cod`. doGet e doPost agora devolvem erro em JSON. Senha do painel trocada por uma simples, a pedido do Rogério (ver SENHAS_PAINEL.txt); para trocar: CHAVE_PAINEL no Code.gs, `clasp push -f` e `clasp deploy -i` com o id da implantação.
- 18/12/2026 (tarde): uma senha por pessoa (USUARIOS_PAINEL no Code.gs, 'senha': 'Nome'). O painel mostra "você entrou como"; a aba "Registro do painel" da planilha guarda cada entrada (no máximo uma a cada 30 min por pessoa) e cada confirmação, isenção, reabertura e cobrança, com quem fez. Lista de senhas em SENHAS_PAINEL.txt.
- 18/12/2026: Anuidade 2026 em aberto (R$ 260, sem data) para 6 Companheiros da lista do Tesoureiro de 17/12/2026 (sem pagamento registrado; nomes só na planilha). Uma linha por cobrança, com código e Pix próprios; a busca mostra "Nome · Anuidade 2026" e cada página avisa da outra cobrança em aberto. Criadas pela ação de painel novaCobranca do script (copia oficina, nome, WhatsApp e e-mail da linha do irmão; serve para chamada de capital).
