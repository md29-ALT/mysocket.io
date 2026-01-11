## 22/10/25

```bash
npm init -y
npm i -D typescript
npm i socket.io
npm i ts-node@latest @types/node
npm i -g http-server

cd /socket.io/test1_sio/
http-server -p 8665

```

## 23/10/25

- mis le serveur (server_sio.ts) dans dossier src
- modifié tsconfig.json / package.json en conséquence

démarrage serveur socket.io par 
```bash
npm start
```
démarrage serveur http dans le dossier test1_sio :
```bash
http-server -p 8665
```

Navigateur => http://127.0.0.1:8665/client_sio.html

