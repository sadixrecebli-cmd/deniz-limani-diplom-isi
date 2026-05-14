function generateTicket() {
    let person = prompt("Zəhmət olmasa, ad və soyadınızı daxil edin:", "Müştəri");

    if (!person || person === "Müştəri") {
        alert("Bilet üçün ad daxil edilməlidir!");
        return;
    }

    // Yeni pəncərə açırıq
    const ticketWindow = window.open('', '_blank', 'width=800,height=600');

    // Biletin dizaynını və məlumatlarını bura yazırıq
    ticketWindow.document.write(`
        <html>
        <head>
            <title>SAHİL Limanı - Bilet</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; display: flex; justify-content: center; padding: 50px; background: #f4f7f6; }
                .ticket { 
                    width: 600px; height: 230px; background: white; border: 1px solid #ddd; 
                    display: flex; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); overflow: hidden;
                    position: relative;
                }
                .left { flex: 2; padding: 25px; border-right: 2px dashed #ccc; }
                .right { flex: 1; background: #fafafa; display: flex; flex-direction: column; align-items: center; justify-content: center; }
                h2 { color: #2c3e50; margin-bottom: 10px; font-size: 20px; text-transform: uppercase; }
                p { font-size: 14px; margin: 5px 0; color: #555; }
                .qr { width: 90px; height: 90px; margin-bottom: 10px; }
                .id { font-size: 11px; color: #999; }
                .contact-info { margin-top: 15px; font-size: 13px; color: #3498db; font-weight: bold; }
                
                @media print { .print-btn { display: none; } }
                .print-btn { 
                    position: fixed; top: 20px; right: 20px; padding: 10px 20px; 
                    background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer; 
                }
            </style>
        </head>
        <body>
            <button class="print-btn" onclick="window.print()">PDF Kimi Saxla / Çap Et</button>
            <div class="ticket">
                <div class="left">
                    <h2>SAHİL dəniz limanı</h2>
                    <p><strong>Sərnişin:</strong> ${person}</p>
                    <p><strong>Xidmət:</strong> Gəmi Gəzintisi</p>
                    <p><strong>Marşrut:</strong> Sahil Limanı — Panorama</p>
                    <p><strong>Tarix:</strong> 14.05.2026</p>
                    <div class="contact-info">📞 Əlaqə: 070-807-40-07</div>
                </div>
                <div class="right">
                    <img class="qr" src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=SAHIL-${person}" alt="QR">
                    <div class="id">№ 000123</div>
                </div>
            </div>
        </body>
        </html>
    `);

    ticketWindow.document.close();
}