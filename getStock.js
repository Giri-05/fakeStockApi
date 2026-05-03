export function getstockApi(){
    return {
        name: "CodepunkAI",
        sym: "CPA",
        price: (Math.random()*4).toFixed(2),
        time: new Date().toLocaleTimeString()
    }
}
