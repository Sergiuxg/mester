function openModal() {
    document.getElementById('offerModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

function closeModal() {
    document.getElementById('offerModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('offerForm').reset();
    document.getElementById('successMessage').classList.remove('show');
    document.getElementById('errorMessage').classList.remove('show');
}

// Închide modal când se dă click în afara lui
document.getElementById('offerModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

function submitForm(event) {
    event.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Se trimite...';

    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };

    // 🔵 Telegram Bot Credentials
    const BOT_TOKEN = "8414600905:AAHb4IP0r8qliYy5DnU_Thmm6Tx_64sGbOQ";
    const CHAT_ID = "5879928567";

    // 🔵 Mesajul trimis în Telegram
    const textMessage =
        `📩 Solicitare Nouă de Ofertă\n\n` +
        `👤 Nume: ${formData.name}\n` +
        `📞 Telefon: ${formData.phone}\n` +
        `💬 Mesaj: ${formData.message}\n\n` +
        `— Trimisa de pe site.`;

    // 🔵 Trimitem mesajul
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: textMessage
        })
    })
        .then(res => res.json())
        .then(data => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Trimite Cererea';

            if (data.ok) {
                successMsg.classList.add('show');
                errorMsg.classList.remove('show');
                document.getElementById('offerForm').reset();

                setTimeout(() => {
                    closeModal();
                }, 3000);
            } else {
                throw new Error("Eroare Telegram");
            }
        })
        .catch(error => {
            console.error(error);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Trimite Cererea';

            errorMsg.classList.add('show');
            successMsg.classList.remove('show');
        });

}