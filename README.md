# Help Acabamentos e Marmoraria

O Wix usa o projeto Astro da raiz. O index.html da raiz é a versão anterior para GitHub Pages e não faz parte do build do Wix.

## Alterar o WhatsApp

Edite apenas `src/contato.json` com 55, DDD e os nove dígitos do celular, sem espaços. O rodapé e os links de orçamento nas duas páginas usam esse valor.

## Entrega

PRs para main rodam testes e build sem credenciais. Um push em main (inclusive merge) publica a revisão validada. Também é possível usar Actions → Help Wix → Run workflow na main. Uma execução antiga falha se outra revisão já estiver na main.

O destino de produção é www.helpacabamentos.com.br. O siteId de wix.config.json deve coincidir com o permitido no workflow. Mantenha WIX_API_KEY nos secrets do GitHub Actions, com acesso ao ambiente e à publicação do site oficial. Nunca coloque a chave em arquivos ou no PR.

## Desenvolvimento

Use Node da .nvmrc e npm ci. Rode npm test. Para desenvolvimento conectado, use npm exec -- wix login, npm exec -- wix env pull e npm run dev. Para compilar, rode npm run build. O arquivo .env.local fica fora do Git.

Se o CLI indicar alterações externas, compare a versão armazenada no Wix com a main antes de publicar. O workflow não força a substituição.
