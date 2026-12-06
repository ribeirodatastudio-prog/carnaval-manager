# Referência: cartas do Slay the Spire 2

Material de consulta para desenhar as cartas do Carnaval Manager. Não é usado pelo jogo.

| Arquivo | O que tem |
| --- | --- |
| `sts2-cartas.md` | As 717 cartas (versão v0.114.0, beta, com The Fool) por personagem e raridade: custo, tipo, efeito e melhoria. Abre com tabelas de distribuição de raridade, curva de custo e palavras-chave. |
| `sts2-cartas.csv` | O mesmo conteúdo em tabela, para filtrar numa planilha. |
| `sts2-cartas.json` | O mesmo conteúdo para ler em código. |
| `gerar_referencia.py` | Script que gerou os três arquivos. |

Nomes e textos vêm da localização oficial em português, com o nome em inglês ao lado. `6 (9)` = valor base (valor da carta melhorada).

## Como atualizar depois de um patch

```bash
git clone --depth 1 https://github.com/ptrlrd/spire-codex /tmp/spire-codex
python3 docs/referencias/sts2/gerar_referencia.py /tmp/spire-codex/data-beta/latest docs/referencias/sts2 vX.Y.Z
```

Para a versão estável em vez da beta, troque `data-beta/latest` por `data`.

Fonte dos dados: [Spire Codex](https://github.com/ptrlrd/spire-codex), que extrai os dados dos arquivos do jogo.
