const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.on("connect", () => {

    console.log("Connected");

});

socket.on("songStarted", (data) => {

    console.log("Song Started Event");

    console.log(data);

});

socket.on("disconnect", () => {

    console.log("Disconnected");

});

socket.on(

    "radioStarted",

    data=>{

        console.log(data);

    }

);

socket.on(

    "songChanged",

    data => {

        console.log(data);

    }

);

socket.on(

    "radioPaused",

    data => {

        console.log(data);

    }

);

socket.on(

    "radioResumed",

    data => {

        console.log(data);

    }

);