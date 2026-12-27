# Metamorphose — versão para hospedagem própria

Seu perfil completo, com HTML, CSS, JavaScript e servidor Node.js. Inclui o demônio ASCII centralizado, a borboleta e o olho alternando a cada 10 segundos, escolha de fundo por visitante, foto/GIF/vídeo personalizados, links com ícones, playlist e painel protegido com salvamento automático.

**Não é um HTML isolado.** O servidor salva as configurações em um arquivo JSON e as mídias em disco, para que todos os visitantes vejam as mudanças. Hospedagens exclusivamente estáticas não conseguem manter esse recurso.

## Testar no seu computador (Windows)

1. Instale o Node.js **22 ou superior**.
2. Extraia o ZIP. Abra a pasta que contém `package.json` no VS Code ou PowerShell.
3. Rode os comandos:

```powershell
Copy-Item .env.example .env
notepad .env
```

4. Troque `ADMIN_PASSWORD` no arquivo `.env` por uma senha sua, com no mínimo 12 caracteres. Salve.
5. Inicie:

```powershell
npm run start:env
```

6. Abra **http://localhost:3000**. Clique em **Editar perfil** e use a senha que você configurou.

Se editar os arquivos de código em `src/`, rode `npm run build` antes de iniciar novamente. Não é necessário instalar pacotes externos. Para testar o servidor, rode `npm test`.

## Hospedar no Railway

- Extraia o ZIP e envie os arquivos para seu repositório GitHub. Não envie o arquivo `.env` nem a pasta `data`.
- Crie um serviço a partir do repositório. O `Dockerfile` incluído constrói e executa o projeto automaticamente.
- Nas variáveis do serviço, crie `ADMIN_PASSWORD` com sua própria senha forte.
- Adicione um **volume persistente** montado em `/data` e defina `DATA_DIR=/data`. Sem esse volume, as alterações e os arquivos enviados podem ser perdidos em um redeploy.
- O servidor usa a variável `PORT` do ambiente. Configure um domínio para o serviço apontando para a porta em que ele escuta.
- Abra o domínio e use o painel de edição. A página publicada consulta as alterações a cada 5 segundos.

Também funciona em uma VPS ou qualquer hospedagem que execute Node.js, desde que o diretório de dados persista entre reinicializações. Com Docker, use `docker build -t metamorphose .`, um volume montado em `/data`, uma senha como variável de ambiente e a porta 3000 exposta.

## Dados e limites

- O arquivo `data/profile.json` armazena as configurações do perfil.
- A pasta `data/media/` guarda suas fotos, GIFs, vídeos, ícones e músicas.
- Faça backup do diretório de dados, incluindo os arquivos de metadados. Use uma única instância do servidor por volume para evitar escritas concorrentes.
- Limites: 20 MB por imagem/GIF e 35 MB por áudio ou vídeo. Vídeos de fundo são reproduzidos sem som para não interferir com o player.
- A senha do site hospedado no ChatGPT não está incluída neste ZIP. Defina uma nova senha. O ZIP contém o código e as animações padrão, não as fotos, músicas ou configurações já salvas na hospedagem anterior. Configure-as novamente no novo site.
- O site é independente da hospedagem no ChatGPT; alterações feitas em uma hospedagem não sincronizam com a outra automaticamente.

## Arquivos

- `src/index.html` — estrutura e estilos.
- `src/app.js` — animações, player e editor.
- `src/art.json` — quadros ASCII da borboleta e do olho.
- `src/worker.js` — API de configurações e uploads.
- `server.mjs` — servidor HTTP com persistência local.
- `dist/server/index.js` — versão compilada pronta para execução.
- `Dockerfile` — implantação.
