function genereazaRecomandare(temperatura, conditii) {
    let sfat;

    if (temperatura < 5) {
        sfat = "Este foarte frig, poarta o geaca groasa de iarna, acopera-ti capul si gatul, pentru a evita o raceala.";
    } 
    else if (temperatura < 15) {
        sfat = "Este destul de racoare, ia un hanorac gros sau o geaca de primavara/toamna.";
    } 
    else if (temperatura < 22) {
        sfat = "Este destul de cald, cred ca iti poti lua un hanorac subtire sau o jacheta usoara.";
    } 
    else {
        sfat = "Este foarte cald, un tricou si o pereche de pantaloni scurti sunt suficienti.";
    }

    if (conditii === "Rain") {
        sfat += " \nNu uita umbrela sau o geaca impermeabila!";
    }
    if (conditii === "Clear") {
        sfat += " \nE senin, s-ar putea sa ai nevoie de ochelari de soare.";
    }
    
    return sfat;
}

async function getRecomandare() {
    
    const cheieApi = "0a77cf8d2bad218706d8bb269b0709ca"; 
    
    const oras = document.getElementById("oras").value; 

    const linkul = `https://api.openweathermap.org/data/2.5/weather?q=${oras}&units=metric&appid=${cheieApi}`;
    
    document.getElementById("rezultat").innerHTML = `<p>Se preiau datele pentru ${oras}...</p>`;

    const response = await fetch(linkul);
    
    if (response.ok) {
        try {
            const data = await response.json();
            
            const temp = data.main.temp;
            const conditii = data.weather[0].main;
            const tempSimtita = data.main.feels_like;
            const numeOras = data.name;

            const recomandareText = genereazaRecomandare(temp, conditii);

            const rezultatHtml = `
                <h2>Vremea acum în ${numeOras}:</h2>
                <p>Temperatura: ${temp.toFixed(1)}°C (se simte ca ${tempSimtita.toFixed(1)}°C)</p>
                <p>Condiții: ${conditii}</p>
                <h3>Recomandarea noastră:</h3>
                <p>${recomandareText.replace('\n', '<br>')}</p> 
            `;
            
            document.getElementById("rezultat").innerHTML = rezultatHtml;
        
        } catch (error) {
            document.getElementById("rezultat").innerText = "Eroare la procesarea datelor primite de la server.";
            console.error(error); 
        }
        
    } else {
        if (response.status === 404) {
            document.getElementById("rezultat").innerText = "Eroare: Orașul nu a fost găsit. Verifică ortografia.";
        } else if (response.status === 401) {
            document.getElementById("rezultat").innerText = "Eroare: Cheia API este invalidă.";
        } else {
            document.getElementById("rezultat").innerText = `A apărut o eroare. Cod: ${response.status}`;
        }
    }
} 	 	