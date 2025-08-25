// /api/contact.js - Vercel Serverless Function
const nodemailer = require("nodemailer");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Método no permitido" });
    return;
  }

  try {
    const { nombre, email, telefono, mensaje } = req.body || {};
    if (!nombre || !email || !mensaje) {
      res.status(422).json({ ok: false, error: "Faltan campos requeridos" });
      return;
    }

    // Config SMTP (variables de entorno en Vercel)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || "false") === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.FROM_EMAIL, // ej: no-reply@tudominio.com
      to: process.env.TO_EMAIL,     // ej: tu correo destino
      subject: "Nuevo mensaje desde el formulario - Videla Human Skills",
      text: `Nombre: ${nombre}
Email: ${email}
Teléfono: ${telefono || ""}

${mensaje}
`,
      replyTo: email,
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "No se pudo enviar el correo" });
  }
};
