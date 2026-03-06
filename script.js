const button = document.getElementById("button")

button.addEventListener("click", ()=> {
    const valuta = document.getElementById("cel")
    const url = 'https://hexarate.paikama.co/api/rates/HUF/GBP/latest'



fetch(url)
.then (response => response.json())
.then (json => {
    console.log(json)
    document.getElementById("eredmeny").innerHTML = document.getElementById("Ft").value * json.data.wid
})
.catch (error => console.log("ERROR"))
})


