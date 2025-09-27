require("dotenv").config()
const Cuybot = require("./app/Cuybot")

const token = process.env.TELEPGRAM_TOKEN
const options = {
    polling: true
}

const cuybot = new Cuybot(token, options)

const main = () => {    
    cuybot.getSticker()
    cuybot.getGreeting()
    cuybot.getFollow()
    cuybot.getQuote()
    cuybot.getNews()
    cuybot.getQuake()
    cuybot.getHelp()
}

main()