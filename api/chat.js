export default function handler(req, res) {
  res.status(200).json({
    success: true,
    name: "BRSAI Cloud",
    version: "1.0",
    message: "Sunucu aktif ⚡ BRSAI Cloud API başarıyla çalışıyor!"
  });
}
