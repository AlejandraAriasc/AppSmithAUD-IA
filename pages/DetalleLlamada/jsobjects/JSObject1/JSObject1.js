export default {

	puntaje(valor, max, par) {
  if (!valor || valor === "NA") return 0;

  const v = String(valor).toUpperCase();

  if (v === "MAX") return max;
  if (v === "PAR") return par;
  if (v === "MIN") return 0;

  return 0;
},

  
  config() {
    return [

      // 1. Estructura
      { sel: sel_inicio_llamada, max: 5, par: 3 },
      { sel: sel_cierre, max: 10, par: 5 },
      { sel: sel_objeciones, max: 12, par: 6 },

      // 2. Venta consultiva
      { sel: sel_exploracion, max: 10, par: 5 },
      { sel: sel_personalizacion, max: 10, par: 5 },
      { sel: sel_generacion, max: 5, par: 3 },

      // 3. Comunicación
      { sel: sel_escucha, max: 9, par: 5 },
      { sel: sel_claridad, max: 8, par: 4 },
      { sel: sel_empatia, max: 9, par: 5 },

      // 4. Procesos
      { sel: sel_registro, max: 10, par: 5 },
      { sel: sel_cumplimiento, max: 6, par: 3 },
      { sel: sel_tiempo, max: 6, par: 3 }

    ];
  },


  totalAuditor() {
    return this.config()
      .map(p => this.puntaje(p.sel?.selectedOptionValue, p.max, p.par))
      .reduce((a, b) => a + b, 0);
  },


  parcialAuditor() {
    return this.config()
      .map(p => {
        const val = p.sel?.selectedOptionValue;
        if (!val || val === "NA") return 0;
        return this.puntaje(val, p.max, p.par);
      })
      .reduce((a, b) => a + b, 0);
  },


  totalIA() {
    const campos = [
      txt_puntos_inicio_IA,
      txt_puntos_cierre_IA,
      txt_puntos_objeciones_IA,
      txt_puntos_exploracion_IA,
      txt_puntos_generacion_IA,
      txt_puntos_personalizacion_IA,
      txt_puntos_clari_IA,
      txt_puntos_empat_IA,
      txt_puntos_escu_IA,
      txt_puntos_cumpli_IA,
      txt_puntos_registro_IA,
      txt_puntos_tiempo_IA
    ];

    return campos
      .map(c => Number(c?.text || 0))
      .reduce((a, b) => a + b, 0);
  },

  parcialIA() {
    const campos = [
      txt_puntos_inicio_IA,
      txt_puntos_cierre_IA,
      txt_puntos_objeciones_IA,
      txt_puntos_exploracion_IA,
      txt_puntos_generacion_IA,
      txt_puntos_personalizacion_IA,
      txt_puntos_clari_IA,
      txt_puntos_empat_IA,
      txt_puntos_escu_IA,
      txt_puntos_cumpli_IA,
      txt_puntos_registro_IA,
      txt_puntos_tiempo_IA
    ];

    return campos
      .map(c => c?.text)
      .filter(v => v !== "" && v !== null)
      .map(v => Number(v || 0))
      .reduce((a, b) => a + b, 0);
  },

hayFriccion() {
  const auditor = this.totalAuditor();
  const ia = this.totalIA();


  if (this.config().every(p => !p.sel?.selectedOptionValue || p.sel.selectedOptionValue === "NA")) {
    return false;
  }

  return ia !== auditor;
},

};