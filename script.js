document.addEventListener("DOMContentLoaded", () => {
    const systemTextEl = document.getElementById("system-text");
    const statusTextEl = document.getElementById("status-text");
    const decryptBtn = document.getElementById("decrypt-btn");
    const terminalScreen = document.getElementById("terminal-screen");
    const heartScreen = document.getElementById("heart-screen");
    const textArea = document.getElementById("text-area");

    const fullMessage = "[system] Initializing heart.PROTOCOL_v2.0...";
    const textToAdd = "lulu aeni";
    
    let charIndex = 0;
    let isFilling = false;

    // 1. Efek Mengetik Teks Sistem (Halaman Awal)
    function typeSystemText() {
        if (charIndex < fullMessage.length) {
            systemTextEl.textContent += fullMessage.charAt(charIndex);
            charIndex++;
            setTimeout(typeSystemText, 50); // Kecepatan mengetik per karakter (50ms)
        } else {
            // Setelah selesai mengetik, munculkan teks status paket
            setTimeout(() => {
                statusTextEl.classList.add("show-element");
                
                // Setelah teks status muncul, baru munculkan tombol buka pesan
                setTimeout(() => {
                    decryptBtn.classList.add("show-element");
                }, 800);

            }, 500);
        }
    }

    // Jalankan efek mengetik begitu halaman web dibuka
    typeSystemText();

    // 2. Efek Memunculkan Kata Love secara Acak Seterusnya (Nggak Habis-habis)
    function addTextRandomly() {
        // Jika layar belum berpindah, jangan jalankan fungsinya
        if (!isFilling) return; 

        const span = document.createElement("span");
        span.className = "love-word";
        span.textContent = textToAdd;

        // Koordinat acak murni ke seluruh sudut layar laptop / HP
        const padding = 40;
        const randomX = padding + Math.random() * (window.innerWidth - padding * 3);
        const randomY = padding + Math.random() * (window.innerHeight - padding * 2);

        span.style.left = `${randomX}px`;
        span.style.top = `${randomY}px`;

        // Memberikan variasi ukuran tulisan acak agar terlihat estetik dan tumpang tindih alami
        const randomScale = 0.85 + Math.random() * 0.4;
        span.style.transform = `scale(${randomScale})`;

        textArea.appendChild(span);

        // Fungsi ini akan memanggil dirinya sendiri terus-menerus setiap 100 milidetik (0.1 detik)
        setTimeout(addTextRandomly, 100); 
    }

    // 3. Aksi ketika Tombol Buka Pesan Diklik
    decryptBtn.addEventListener("click", () => {
        if (isFilling) return; // Mencegah bug jika tombol diklik berkali-kali

        // Sembunyikan layar terminal hitam di awal
        terminalScreen.classList.add("hidden");
        
        setTimeout(() => {
            terminalScreen.style.display = "none";
            heartScreen.classList.remove("hidden");
            
            // Aktifkan trigger pengisian teks dan mulai munculkan kata love
            isFilling = true;
            addTextRandomly();
        }, 500);
    });
});