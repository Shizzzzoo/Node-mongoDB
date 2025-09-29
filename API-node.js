const http = require('http');

const myServer = http.createServer(
  (req,resp) => {
    resp.writeHead(200,"hello");
    resp.write(JSON.stringify({'name':'sahl'}));
    resp.end();
  }
);

myServer.listen(4500);
