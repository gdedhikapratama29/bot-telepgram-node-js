const TelegramBot = require("node-telegram-bot-api")
const commands = require("../libs/Commands")
const {helpText, invalidCommand} = require("../libs/constant")

class Cuybot extends TelegramBot {
    constructor(token, options) {
        super(token, options)
        this.on("message", (data) => {
            const isInCommand = Object.values(commands).some(keyword => keyword.test(data.text))
            if(!isInCommand) {
                this.sendMessage(data.from.id, invalidCommand, {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: "panduan pengguna",
                                    callback_data: "go_to_invalid"
                                }
                            ]
                        ]
                    }
                })
            }
        })

        this.on("callback_query", (callback) => {
            const callbackName =  callback.data
            if(callbackName == "go_to_invalid") {
                this.sendMessage(callback.from.id, helpText)
            }
        })
    }
    getSticker() {
        this.on("sticker", (data) => {
            this.sendMessage(data.from.id, data.sticker.emoji)
        }) 
    }

    getGreeting() {
        this.onText(commands.gretting, (data) => {
            this.sendMessage(data.from.id, "Halo juga sayang (●'◡'●)")
        })
    }

    getFollow() {
        this.onText(commands.follow, (data, after) => {
            this.sendMessage(data.from.id, `kata-kata mu: ${after[1]}`)
        })
    }

    getQuote() {
      this.onText(commands.quote, async (data) => {
        const quoteEndpoint = "https://api.kanye.rest/"
        try {
        const apiCall = await fetch(quoteEndpoint)
        const { quote } = await apiCall.json()
        this.sendMessage(data.from.id, quote)
        } catch (error) {
            console.error(error)
            this.sendMessage(data.from.id, "silahkan menunggu erorr")
        }
      })
    }

    getNews() {
    this.onText(commands.news, async (data) => {
    const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"


    try {
    const apiCall = await fetch(newsEndpoint)
    const response = await apiCall.json()
    const maxNews = 2

    for (let i = 0; i < maxNews; i++) {
        const news = response.posts[i]
        const {title, image, headline} = news

        this.sendMessage(data.from.id, `${title}\n\n${headline}\n${image}`)
    }
    console.log(response)
    } catch (error) {
        console.error(error)
    }
    })
    }

    getQuake() {
        const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"

        try {
           this.onText(commands.gempa, async (data) => {
               const apiCall = await fetch(quakeEndpoint)  
               const response = await apiCall.json()
               const {gempa} = response.Infogempa
               const {Wilayah, Magnitude, Kedalaman, Jam, Tanggal } = gempa

               this.sendMessage(data.from.id, `📢 info gempa terkini:\n\n🌏 wilayah: ${Wilayah}\n ⚡magnitude: ${Magnitude}\n 📏kedalaman: ${Kedalaman}\n 🕒 jam: ${Jam}\n 🗓️tanggal: ${Tanggal}`)
           })
        } catch (error) {
            console.error(error)
        }
    }

    getHelp() {
        this.onText(commands.help, async (data) => {
            const botProfile = await this.getMe()
            this.sendMessage(data.from.id, helpText)
        })
    }
}

module.exports = Cuybot