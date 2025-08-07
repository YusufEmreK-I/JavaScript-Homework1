// Kullanıcıdan adını alıyoruz
let isim = prompt("Adınızı girin.");

// Eğer kullanıcı bir şey yazmazsa veya iptal'e basarsa, 
// varsayılan olarak 'ziyaretçi' yazalım

if(!isim) {
    isim = "Ziyaretçi";
}

// HTML'de id'si "myName" olan elemana ismi yazdırıyoruz
document.getElementById("myName").textContent = isim

//Dijital saat fonksiyonu
function showTime() {
    // Şu anki tarih ve saat bilgisini alıyoruz
    let date = new Date();
    // Saat, dakika ve saniyeyi alıyoruz
    let saat = date.getHours();
    let dakika = date.getMinutes();
    let saniye = date.getSeconds();

// Tek basamaklı sayıların önüne "0" ekleyelim
// Örneğin 9 yerine 09 gibi

saat = saat < 10 ? "0" + saat : saat;
dakika = dakika < 10 ? "0" + dakika : dakika;
saniye = saniye < 10 ? "0" + saniye : saniye;

// Saat bilgisini birleştiriyoruz
let zaman = `${saat}:${dakika}:${saniye}`;

// HTML'de id'si "myClock" olan elemana bu saat bilgisini yazdırıyoruz

document.getElementById("myClock").textContent = zaman;

// Bu fonksiyonu her 1 saniyede bir tekrar çalıştır ( saatin sürekli güncellenmesi için )
setTimeout(showTime,1000);
}

showTime();
