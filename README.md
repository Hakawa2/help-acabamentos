# Help Acabamentos e Marmoraria

O Wix usa o projeto Astro da raiz. O index.html da raiz é a versão anterior para GitHub Pages e não faz parte do build do Wix.

## Alterar o WhatsApp

Edite apenas `src/contato.json` com 55, DDD e os nove dígitos do celular, sem espaços. O rodapé e os links de orçamento nas duas páginas usam esse valor.

## Entrega

PRs para main rodam testes e build sem credenciais. Um push em main (inclusive merge) publica a revisão validada. Também é possível usar Actions → Help Wix → Run workflow na main. Uma execução antiga falha se outra revisão já estiver na main.

O destino inicial é a prévia de migração. Crie o secret WIX_API_KEY em Settings → Secrets and variables → Actions, com uma chave autorizada para a Help que permita ao CLI obter o ambiente e publicar. Nunca coloque esse valor em arquivos ou no PR. Use um runner hospedado pelo GitHub. Para ativar após o merge, execute o workflow manualmente na main.

A migração é separada da publicação. Após concluí-la no Wix, atualize wix.config.json com a configuração final fornecida pelo Wix e o siteId permitido no workflow no mesmo PR. Confira o WIX_CLIENT_ID público do build de validação e o acesso da chave ao destino final. Não reutilize o destino temporário depois da migração.

## Desenvolvimento

Use Node da .nvmrc e npm ci. Rode npm test. Para desenvolvimento conectado, use npm exec -- wix login, npm exec -- wix env pull e npm run dev. Para compilar, rode npm run build. O arquivo .env.local fica fora do Git.

Se o CLI indicar alterações externas, compare a versão armazenada no Wix com a main antes de publicar. O workflow não força a substituição.
