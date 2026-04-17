export default {

  manejarGuardado: (campo, texto) => {
    clearTimeout(appsmith.store.timer);

    const limpio = texto?.replace(/<[^>]*>/g, "").trim();

    if (!limpio) return;

    storeValue("guardando", true);

    const t = setTimeout(() => {
      getGuardarComentario.run({
        campo: campo,
        valor: limpio
      });
    }, 1000);

    storeValue("timer", t);
  },

  copiarTodo: () => {
    const data = getInteraccion.data?.[0] || {};

    const texto = `
TRANSCRIPCIÓN:
${data.transcripcion || ""}

--------------------------------------

RESUMEN:
${data.resumen_interaccion || ""}

--------------------------------------

DATOS DE PROGRAMA:
${data.datos_programa || ""}

--------------------------------------

EXTRACCIÓN TRANSCRIPCIÓN:
${data.evidencia_transcripcion || ""}

--------------------------------------

DATOS AYUDA VENTAS:
${data.evidencia_av || ""}
    `.trim();

    copyToClipboard(texto);

    showAlert("Información copiada ✅", "success");
  },

  irDetalle: () => {
    const data = DetalleAuditoria.data?.[0];

    if (!data?.guid) {
      showAlert("Error: no hay ID de auditoría", "error");
      return;
    }

    storeValue("idAuditoria", data.guid);
    storeValue("idLlamada", data.title);

    navigateTo("DetalleLlamada");
  }

};