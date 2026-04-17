export default {
  normalizar: (txt) =>
    txt?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(),

  getData: (atributo) => {
    const data = getEvidenciasIA.data || [];

    const encontrado = data.find(
      x => mapEvidencias.normalizar(x.Atributo) === mapEvidencias.normalizar(atributo)
    );

    return {
      evidencia: encontrado?.EvidenciaIA || "",
      calificacion: encontrado?.CalificacionIA || "",
      puntos: encontrado?.PuntosObtenidos || ""
    };
  }
}

