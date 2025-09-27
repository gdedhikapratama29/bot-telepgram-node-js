const token = process.env.TELEPGRAM_TOKEN
const bot = new Telepgram(token, {
    polling: true})

// bot.on("message", async (data) => {
//     if(data.text !== "!halo") {
//         const botProfile = await bot.getMe()
//         bot.sendMessage(data.from.id, `Selamat Datang di bot ${botProfile.first_name}!\n ada bisa yang saya bantu?`)
//     }
// })

//panggil bot dalem bentuk stiker 

bot.on("sticker", (data) => {
    bot.sendMessage(data.from.id, "📱")
})
bot.onText(/^!halo$/, (data) => {
    bot.sendMessage(data.from.id, "Halo juga sayang (●'◡'●)")
})

bot.onText(/^!follow(.+)/, (data, after) => {
    console.log(after[1])
    bot.sendMessage(data.from.id, `kata-kata mu: ${after[1]}`)
})

//fetching data API

bot.onText(/^!quote$/, async (data) => {
    const quoteEndpoint = "https://api.kanye.rest/"

    try {
    const apiCall = await fetch(quoteEndpoint)
    const { quote } = await apiCall.json()
    bot.sendMessage(data.from.id, quote)
    } catch (error) {
        console.error(error)
        bot.sendMessage(data.from.id, "maaf silahkan coba lagi🙏")
    }
})

bot.onText(/^!news$/, async (data) => {
    const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"

    bot.sendMessage(data.from.id, "mohon tunggu sebentar...")

    try {
    const apiCall = await fetch(newsEndpoint)
    const response = await apiCall.json()
    const maxNews = 2

    for (let i = 0; i < maxNews; i++) {
        const news = response.posts[i]
        const {title, image, headline} = news

        bot.sendMessage(data.from.id, `${title}\n${headline}\n${image}`)
    }
    console.log(response)
    } catch (error) {
        console.error(error)
    }
})