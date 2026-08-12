const { io } = require("socket.io-client");

const socket = io(

    "http://localhost:5000",

    {

        auth:{

            token:"YOUR_JWT"

        }

    }

);

socket.emit(

    "joinSignaling"

);

socket.on("disconnect", () => {

    console.log("Disconnected");

});