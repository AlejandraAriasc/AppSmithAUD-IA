export default {
  resultados: [],
  index: 0,

  normalizar: (texto) => texto || "",

  buscar: (texto, contenido) => {
    if (!texto) {
      buscador.resultados = [];
      buscador.index = 0;
      return contenido;
    }

    const safe = texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${safe})`, "gi");

    // Guardar coincidencias
    buscador.resultados = [...contenido.matchAll(regex)];
    buscador.index = 0;

    return contenido.replace(
      regex,
      `<mark style="background: yellow;">$1</mark>`
    );
  },

  siguiente: () => {
    if (buscador.resultados.length === 0) return;
    buscador.index = (buscador.index + 1) % buscador.resultados.length;
  },

  anterior: () => {
    if (buscador.resultados.length === 0) return;
    buscador.index =
      (buscador.index - 1 + buscador.resultados.length) %
      buscador.resultados.length;
  },

  contador: () => {
    if (!input_buscar.text) return "0 de 0";
    return `${buscador.resultados.length === 0 ? 0 : buscador.index + 1} de ${buscador.resultados.length}`;
  }
};