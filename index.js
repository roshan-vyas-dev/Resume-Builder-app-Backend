// json server

const  jsonServer =require('json-server');

// create resume-server

const rbServer = jsonServer.create();

// router
const router=jsonServer.router('db.json');

// middleware

const middleware= jsonServer.defaults();

// PORT

const port = 4000;

// create middleware for rb server

rbServer.use(middleware);

// router for rb-server

rbServer.use(router);


rbServer.listen(port,()=>{
    console.log(`Rb-Server started running at port:${port}....waiting for the client request...`);
    
})


