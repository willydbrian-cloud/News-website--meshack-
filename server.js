// server.js

const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3000;

let loggedIn = false;

const server = http.createServer((req, res) => {

    // HOME PAGE
    if(req.url === '/' || req.url === '/home'){

        if(loggedIn){
            serveFile('pages/index.html', 'text/html', res);
        }
        else{
            redirectToLogin(res);
        }

    }

    // TRENDING PAGE
    else if(req.url === '/trending'){

        if(loggedIn){
            serveFile('pages/trending.html', 'text/html', res);
        }
        else{
            redirectToLogin(res);
        }

    }

    // BUSINESS PAGE
    else if(req.url === '/business'){

        if(loggedIn){
            serveFile('pages/business.html', 'text/html', res);
        }
        else{
            redirectToLogin(res);
        }

    }

    // TECH PAGE
    else if(req.url === '/tech'){

        if(loggedIn){
            serveFile('pages/tech.html', 'text/html', res);
        }
        else{
            redirectToLogin(res);
        }

    }

    // LOGIN PAGE
    else if(req.url === '/login'){
        serveFile('pages/login.html', 'text/html', res);
    }

    // REGISTER PAGE
    else if(req.url === '/register'){
        serveFile('pages/register.html', 'text/html', res);
    }

    // CSS
    else if(req.url === '/style.css'){
        serveFile('style.css', 'text/css', res);
    }

    // REGISTER USER
    else if(req.url === '/register-user' && req.method === 'POST'){

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const data = querystring.parse(body);

            const username = data.username.trim();
            const password = data.password.trim();

            const user = `${username},${password}\n`;

            fs.appendFile('users.txt', user, err => {

                if(err){
                    res.end('Error saving user');
                }
                else{

                    res.end(`
                        <html>
                        <head>
                            <link rel="stylesheet" href="/style.css">
                        </head>
                        <body>

                            <h1>Registration Successful</h1>

                            <a href="/login">Login Here</a>

                        </body>
                        </html>
                    `);

                }

            });

        });

    }

    // LOGIN USER
    else if(req.url === '/login-user' && req.method === 'POST'){

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const data = querystring.parse(body);

            const username = data.username.trim();
            const password = data.password.trim();

            fs.readFile('users.txt', 'utf8', (err, users) => {

                if(err){
                    res.end('Error reading users file');
                    return;
                }

                const lines = users.split('\n');

                let found = false;

                lines.forEach(line => {

                    const [savedUser, savedPass] =
                        line.split(',').map(item => item.trim());

                    if(username === savedUser &&
                       password === savedPass){

                        found = true;
                    }

                });

                if(found){

                    loggedIn = true;

                    res.end(`
                        <html>
                        <head>
                            <link rel="stylesheet" href="/style.css">
                        </head>
                        <body>

                            <h1>Login Successful</h1>

                            <a href="/home">Go To Homepage</a>

                        </body>
                        </html>
                    `);

                }
                else{

                    res.end(`
                        <html>
                        <head>
                            <link rel="stylesheet" href="/style.css">
                        </head>
                        <body>

                            <h1>Invalid Credentials</h1>

                            <a href="/login">Try Again</a>

                        </body>
                        </html>
                    `);

                }

            });

        });

    }

    // PAGE NOT FOUND
    else{

        res.writeHead(404);

        res.end(`
            <h1>404 Page Not Found</h1>
        `);

    }

});


// SERVE FILE FUNCTION
function serveFile(filePath, contentType, res){

    fs.readFile(path.join(__dirname, filePath), (err, data) => {

        if(err){

            res.writeHead(500);

            res.end('Server Error');

        }
        else{

            res.writeHead(200, {
                'Content-Type': contentType
            });

            res.end(data);

        }

    });

}


// LOGIN REDIRECT
function redirectToLogin(res){

    res.end(`
        <html>
        <head>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>

            <h1>Please Login First</h1>

            <a href="/login">Login</a>

        </body>
        </html>
    `);

}


server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});