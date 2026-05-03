import {getstockApi} from './getStock.js'

setInterval(function(){
    const stockData = getstockApi()
    renderstockData(stockData)
}, 1500);

let previousPrice = (Math.random()*4).toFixed(2)
function renderstockData(stockData){
    const Stockname = document.getElementById("name")
    const Stocksymbol = document.getElementById("symbol")
    const Stockprice = document.getElementById("price")
    const StockPriceSymbol = document.getElementById("pricesym")
    const Stocktime = document.getElementById("time")

    const {name, sym, price, time} = stockData
    //console.log(stockData)
    const priceIcon = price > previousPrice ? 'green.png' : price < previousPrice ? 'red.png' : 'grey.png'

    const priceIconElement = document.createElement('img')
    priceIconElement.src = `src/${priceIcon}`
    priceIconElement.alt = "PriceIconSymbol"
    StockPriceSymbol.innerHTML = ''
    StockPriceSymbol.appendChild(priceIconElement)

    Stockname.innerText=`Name: ${name}`
    Stocksymbol.innerText=`Symbol: ${sym}`
    Stockprice.innerText=`Price: ${price}`
    Stocktime.innerText=`Time: ${time}`
}
