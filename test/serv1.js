//import  * as http from "http"
import http from "http";
//const http = require('http');
const server = http.createServer((req, res) => {
    // Ici, pas de "next()"
    res.end('Hello world');
});
server.listen(3000);
//# sourceMappingURL=serv1.js.map