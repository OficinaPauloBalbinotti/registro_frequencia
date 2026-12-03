**Acesso em:** https://wolffsroom.github.io/registro_frequencia/folha-frequencia.html

## Instalação no celular (PWA)

Abra o endereço HTTPS, entre com a senha e toque em **Instalar aplicativo**. Se o navegador não abrir a confirmação, siga as instruções exibidas (Samsung Internet, Chrome ou Safari). O botão fica também no final da página. O modo instalado usa o mesmo endereço e armazenamento do navegador que fez a instalação.

## Uso offline

Após o primeiro acesso online e a instalação do service worker, a interface pode abrir offline. Os registros ficam no armazenamento local e a sincronização pendente é tentada ao voltar a conexão ou entrar novamente. Exportações offline dependem de as bibliotecas externas terem sido armazenadas. O cache não inclui dados.json, token.enc.json nem respostas da API GitHub.

## Sincronização

As alterações locais pendentes não são substituídas automaticamente por uma leitura remota. Em caso de divergência do SHA, a escrita é bloqueada e os dados locais são preservados. A resolução de conflitos ainda é manual: preserve/exporte os dados dos dois aparelhos antes de reconciliar. Evite alterações simultâneas em aparelhos diferentes. Não limpe o armazenamento com mudanças pendentes.

## Segurança (pendência importante)

O repositório original usa dados.json público e autenticação no cliente. A tela de senha não protege o arquivo remoto. O token de escrita é armazenado no navegador e existe uma cópia cifrada no repositório. Recomenda-se migrar dados e credenciais para um backend privado com autorização no servidor, revisar o histórico Git e rotacionar o token. Esta atualização não altera o esquema dos dados nem migra credenciais.

## Publicação e testes

Publique os arquivos na raiz atual do GitHub Pages, mantendo o HTTPS. Teste em Samsung Internet e Chrome: login, instalação, reabertura pelo ícone, registro offline, reconexão, conflito entre dois aparelhos e exportações. Ao modificar recursos do PWA, incremente CACHE em sw.js. A instalação depende da versão e das políticas do navegador. Não foi realizado teste físico nesta revisão.
