let melihOlcek = 1;
let resimOlcek = 1;

// Melih'e basınca direkt biter
function melihEvet() {
    const mesaj = document.getElementById('mesaj');
    const sudeBtn = document.getElementById('sude-btn');
    const container = document.querySelector('.buton-grubu');
    
    mesaj.innerHTML = "❤️ EVET! Tabii ki Melih daha çok seviyor! ❤️";
    document.body.style.backgroundColor = "#fff176"; // Mutluluk sarısı
    
    // Sude seçeneğini yok et
    sudeBtn.style.display = "none";
}

// Sude'ye basınca Melih butonu ve Resim büyür
function sudeBaskisi() {
    const melihBtn = document.getElementById('melih-btn');
    const resim = document.getElementById('ana-resim');
    const mesaj = document.getElementById('mesaj');

    // Melih butonu ve resim her basışta devleşir
    melihOlcek += 0.6;
    resimOlcek += 0.2;

    melihBtn.style.transform = `scale(${melihOlcek})`;
    resim.style.transform = `scale(${resimOlcek})`;

    mesaj.innerText = "Yanlış! Bak Melih'in sevgisi sığmıyor artık! 😜";
    
    // Eğer çok büyürse sude butonunu alta itebilir veya ekranı kaplar
    if(melihOlcek > 5) {
        mesaj.innerText = "Boşuna uğraşma, Melih kazanacak! 😂";
    }
}
