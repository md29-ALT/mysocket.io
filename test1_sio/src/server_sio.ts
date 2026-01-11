import { log } from "console"
import { Server, Socket } from "socket.io";

//const io = require('socket.io')(8666)
// Démarrer < http-server -p 8665 > pour servir la page du client
const origin_cors: string[] = ["http://127.0.0.1:8665", "null", "https://site.exemple.fr"];
const valid_users: Set<string> = new Set(["paul", "aa", "bb"])

// server socket.io tourne sur port 8666
const io = new Server(8666, {
    cors: {
        origin: origin_cors, // Liste des origines autorisées
        methods: ["GET", "POST"], // Méthodes HTTP autorisées
        credentials: true, // Autoriser les cookies/headers d'authentification (si nécessaire)
    }
});

// TOKENS
const VALID_TOKENS = new Set(['SECRET_TOKEN_666', 'SECRET_TOKEN_667'])

// Middleware pour vérifier le token à la connexion
const authMiddleWare = (socket: Socket, next: (err?: Error) => void) => {
    const token = socket.handshake.auth.token;
    if (!token || !VALID_TOKENS.has(token)) {
        console.log("bad token")
        return next(new Error("Token invalide. Connexion refusée."));
    }
    //if 
    log("valid users : ", valid_users);
    console.log("fin authMiddleWare : token valide")
    next(); // Autorise la connexion
};

// application authMiddleWare au namespace par défaut :
io.use(authMiddleWare)

// default NameSpace
io.on('connection', (socket: Socket) => {
    log("connecté au default namespace");
    socket.emit("Bienvenue !")
})


// chat NameSpace
const chatNameSpace = io.of('/chat');
// application de authMiddleWare au namespace chat :
chatNameSpace.use(authMiddleWare)
// gestion de la connexion au chat
chatNameSpace.on('connection', (sock: Socket) => {
    log("connecté au namespace /chat")
    sock.on('message', (data) => {
        chatNameSpace.emit('message', data);
    })
})

// namespace Notifications
const notifNameSpace = io.of('/notif');
notifNameSpace.on('connection', (sock: Socket) => {
    log("connecté au namespace /notif")

    sock.on('suscribe', (userId) => {
        sock.join(`user-${userId}`);
    })
})

//const sock = new Socket();
//const sock = io.of('/');