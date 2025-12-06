const screen1 = document.getElementById("screen1")
const screen2 = document.getElementById("screen2")

const inputTextEl = document.getElementById("inputText")
const translateButton = document.getElementById("translateButton")
const originalTextEl = document.getElementById("originalText")
const translatedTextEl = document.getElementById("translatedText")
const startOverButton = document.getElementById("startOverButton")

translateButton.addEventListener("click", async () => {
    const text = inputTextEl.value.trim()
    const lang = document.querySelector("input[name='language']:checked")
    
    if (!text || !lang) return alert("Enter text and choose a language")
    
    const targetLang = lang.value
    
    try {
        translateButton.disabled = true
        translateButton.textContent = "Translating..."
        
        const res = await fetch("https://pollyglot-backend.onrender.com/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({ text, targetLang })
        })
        
        if (!res.ok) throw new Error("Request failed")
        
        const data = await res.json()

        // update second screen text areas
        originalTextEl.value = text
        translatedTextEl.value = data.translation

        // switch screens
        screen1.style.display = "none"
        screen2.style.display = "flex"

    } catch (err) {
        console.error(err)
        alert("Something went wrong while translating.")
    } finally {
        translateButton.disabled = false
        translateButton.textContent = "Translate"
    }
})

startOverButton.addEventListener("click", () => {
    screen2.style.display = "none"
    screen1.style.display = "flex"
    
    inputTextEl.value = ""
})
