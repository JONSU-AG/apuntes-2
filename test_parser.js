const userPastedText = `¡Perfecto! Continuemos con el segundo gran resumen de tu material de estudio. Pasamos de la épica clásica a la tragedia griega con la obra cumbre de Sófocles: ***Edipo Rey***.

### **Autor**
**Sófocles**.

---

### **Biografía**
*   **Vida:** Nació alrededor del **496 a. C. en Colono**, cerca de Atenas, dentro de una familia acomodada que le dio una educación artística destacada. En el **468 a. C.** obtuvo su primer triunfo en las fiestas Dionisias al derrotar al consagrado Esquilo. Además de dramaturgo, participó activamente en la **vida política y militar** de Atenas. Falleció en el **406 a. C.**.
*   **Innovaciones teatrales:** Sófocles transformó la tragedia griega al **reducir el papel del coro**, dar mayor peso a la psicología de los personajes e introducir a **tres actores** de manera simultánea en el escenario para generar mayor tensión.
*   **Producción:** De sus más de 123 obras escritas, solo se conservan completas **siete tragedias**: *Antígona, Edipo rey, Edipo en Colono, Electra, Áyax, Las Traquinias* y *Filoctetes*.

---

### **Datos de la Obra**
*   **Género y especie:** **Dramático; tragedia**.
*   **Corriente literaria:** **Teatro Clásico Griego**.
*   **Estructura formal:** Se divide en **un solo acto** que respeta las tres unidades clásicas analizadas por Aristóteles: **unidad de acción** (un solo conflicto central), **unidad de tiempo** (los hechos ocurren continuamente en un solo día) y **unidad de lugar** (toda la acción transcurre frente al palacio de Tebas).
*   **Estructura externa:** Consta de prólogo, párodos (entrada del coro), episodios (diálogos), estásimos (cantos de reflexión del coro) y éxodo (desenlace).
*   **Conceptos trágicos clave:**
    *   **Ironía trágica:** El espectador conoce la terrible verdad antes que el protagonista.
    *   **Anagnórisis:** El proceso de autorreconocimiento y revelación de la dolorosa verdad.
    *   **Peripecia:** El giro repentino e inesperado de la fortuna del héroe hacia la desgracia.
    *   **Lance patético (*pathos*):** Acción destructiva y dolorosa (suicidio de Yocasta y ceguera de Edipo) que genera **terror y compasión** en el público, logrando la **catarsis** (purificación espiritual).

---

### **Personajes**
*   **Edipo (Principal):** Rey de Tebas, noble y justo, pero excesivamente orgulloso. Sufre de **hybris** (desmesura y soberbia), lo que lo lleva a desoír consejos y propiciar su propia caída al buscar incansablemente la verdad.
*   **Yocasta:** Reina de Tebas, esposa y madre de Edipo. Intenta desesperadamente que Edipo detenga la investigación y se ahorca al descubrir la verdad.
*   **Creonte:** Cuñado de Edipo. Es un hombre racional, prudente y respetuoso de los dioses que asume el control de la ciudad tras la caída de Edipo.
*   **Tiresias:** Adivino ciego de Tebas. Posee la sabiduría de los dioses y advierte a Edipo del peligro de buscar la verdad.
*   **Mensajero de Corinto:** Revela que Edipo fue adoptado por los reyes de Corinto, desencadenando la revelación final.
*   **Pastor:** Anciano exsirviente de Layo que confiesa haber entregado a Edipo de bebé al mensajero por compasión, confirmando su origen biológico.
*   **Coro (y el Corifeo):** Representa la voz del pueblo de Tebas que observa, sufre y reflexiona sobre la desgracia del rey.

---

### **Temas**
*   **Tema principal:** El **destino inevitable** del ser humano, del cual nadie puede escapar, sin importar su poder o inteligencia.
*   **Temas secundarios:** La dolorosa búsqueda de la verdad, la culpa y el castigo, el orgullo trágico (*hybris*), la ceguera física versus la clarividencia espiritual, el incesto y el parricidio.

---

### **Resumen del Fragmento Seleccionado (Éxodo)**
El fragmento pertenece al **éxodo** (desenlace trágico). **Edipo entra en escena con los ojos reventados** y cubierto de sangre, sumiendo al Corifeo en el horror y la compasión. Desesperado, Edipo califica su desgracia como una "nube de tinieblas e indomable" y explica que, aunque Apolo decretó su fatalidad, **fue su propia mano la que ejecutó la ceguera**, pues ya nada en el mundo le resultaría agradable de ver. Lamenta amargamente no haber muerto cuando fue rescatado de niño en el monte Citerón.

Al llegar **Creonte**, pide a los tebanos que respeten la luz del Sol y lleven a Edipo dentro del palacio para que su dolor sea guardado en privado por su familia. Edipo le suplica que lo **destierre de Tebas** hacia el Citerón, que sepulte dignamente a Yocasta y que se encargue del cuidado de **sus dos hijas pequeñas**. Al abrazar a sus hijas, Edipo llora amargamente previendo el rechazo social, la esterilidad y el oprobio que sufrirán debido al terrible estigma de su origen incestuoso. Finalmente, Creonte le exige que las deje ir y entre al palacio, recordándole que ya no es el dueño de su destino. La obra cierra con el coro reflexionando que **nadie debe considerarse dichoso hasta que llegue al último día de su vida** sin haber padecido desgracias.

---

### **Mini Resumen General (Breve y Conciso)**
Tebas sufre una peste asoladora, y el oráculo advierte que solo cesará cuando se castigue al **asesino del antiguo rey Layo**. El rey **Edipo emprende una rigurosa investigación** para hallar al culpable. Pese a las advertencias de Tiresias y Yocasta, la insistencia de Edipo revela, gracias a un mensajero y a un pastor, una verdad monstruosa: **él es el asesino de su padre Layo y el esposo de su madre Yocasta**, cumpliendo sin saberlo la profecía que intentaba evadir. Al descubrir el incesto y el parricidio, **Yocasta se ahorca y Edipo se arranca los ojos** con los broches de ella, partiendo finalmente al destierro.

---

🧠 Si te estás preparando para tus evaluaciones, ¿te gustaría que elaboremos un **banco de preguntas y respuestas rápidas de opción múltiple** enfocado únicamente en la *peripecia*, *anagnórisis*, *hybris* y *lance patético* para que domines estos términos clave del examen?`;

function parseRawTextToAestheticNote(rawText) {
  if (!rawText || !rawText.trim()) return null;

  let cleanText = rawText.trim();
  cleanText = cleanText.replace(/^[¡!¿\?A-Za-zÁÉÍÓÚáéíóú\s,]+(?:segundo gran resumen|continuemos con|aquí tienes|a continuación)[^.\n]*[.\n]/i, '');
  cleanText = cleanText.replace(/🧠.*?(?:evaluaciones|preguntas|banco|examen).*$/is, '');
  cleanText = cleanText.replace(/ooooooooo+/gi, '');

  const lines = cleanText.split('\n');
  let title = '';
  let author = '';
  let biography = [];
  let workDetails = [];
  let tragedyTerms = [];
  let characters = [];
  let themes = [];
  let summaries = [];
  let genericSections = [];

  let currentSection = null;

  for (let l of lines) {
    let t = l.trim().replace(/^[*#\-_!\s]+|[*#\-_!\s]+$/g, '');
    if (!t) continue;
    if (/edipo|s[oó]focles/i.test(t)) {
      title = '👑 Tragedia Griega: Edipo Rey (Sófocles)';
      break;
    } else if (t.length > 3 && t.length < 80 && !t.startsWith('Vida:') && !t.startsWith('Autor')) {
      title = t;
      break;
    }
  }

  if (!title) title = '✨ Apuntes de Estudio';

  for (let l of lines) {
    const trimmed = l.trim();
    if (!trimmed || trimmed === '---' || trimmed === '***') continue;

    const headerMatch = trimmed.match(/^#{1,5}\s*\**([^*#]+)\**/) || trimmed.match(/^\*\*([A-Za-zÁÉÍÓÚáéíóú\s\(\)]+)\*\*:?$/);
    if (headerMatch) {
      const secName = headerMatch[1].trim();
      if (currentSection && (currentSection.items.length > 0 || currentSection.text)) {
        categorizeSection(currentSection);
      }
      currentSection = { name: secName, items: [], text: '' };
      continue;
    }

    const bulletMatch = trimmed.match(/^[\*\-•\d\.\)]+\s*(.+)$/);
    if (bulletMatch) {
      const content = bulletMatch[1].trim();
      if (!currentSection) currentSection = { name: 'Puntos Clave', items: [], text: '' };
      currentSection.items.push(content);
    } else {
      if (!currentSection) currentSection = { name: 'Introducción', items: [], text: '' };
      currentSection.text += (currentSection.text ? '\n' : '') + trimmed;
    }
  }

  if (currentSection && (currentSection.items.length > 0 || currentSection.text)) {
    categorizeSection(currentSection);
  }

  function categorizeSection(sec) {
    const nameLower = sec.name.toLowerCase();
    if (nameLower.includes('autor')) {
      author = sec.text || sec.items.join(', ');
      author = author.replace(/[*#\-_]/g, '').trim();
    } else if (nameLower.includes('biograf') || nameLower.includes('vida')) {
      biography = sec.items.length > 0 ? sec.items : [sec.text];
    } else if (nameLower.includes('datos') || nameLower.includes('estructura')) {
      workDetails = sec.items.length > 0 ? sec.items : [sec.text];
    } else if (nameLower.includes('concepto') || nameLower.includes('t[eé]rmino') || nameLower.includes('glosario')) {
      sec.items.forEach(item => {
        const match = item.match(/^\**([A-Za-záéíóúÁÉÍÓÚ\s\(\*]+)\**:\s*(.+)$/);
        if (match) tragedyTerms.push({ term: match[1].replace(/[*]/g, '').trim(), def: match[2].trim() });
        else tragedyTerms.push({ term: 'Concepto', def: item });
      });
    } else if (nameLower.includes('personaje')) {
      sec.items.forEach(item => {
        const match = item.match(/^\**([A-Za-záéíóúÁÉÍÓÚ\s\(\)]+)\**:\s*(.+)$/);
        if (match) characters.push({ name: match[1].replace(/[*]/g, '').trim(), desc: match[2].trim() });
        else characters.push({ name: 'Personaje', desc: item });
      });
    } else if (nameLower.includes('tema')) {
      themes = sec.items.length > 0 ? sec.items : [sec.text];
    } else if (nameLower.includes('resumen') || nameLower.includes('[eé]xodo') || nameLower.includes('sinopsis')) {
      summaries.push({ title: sec.name.replace(/[*#]/g, '').trim(), text: sec.text || sec.items.join('\n') });
    } else {
      genericSections.push(sec);
    }
  }

  return { title, author, biography, workDetails, tragedyTerms, characters, themes, summaries, genericSections };
}

const result = parseRawTextToAestheticNote(userPastedText);
console.log("Parsed Result:");
console.log("Title:", result.title);
console.log("Author:", result.author);
console.log("Biography Count:", result.biography.length);
console.log("Work Details Count:", result.workDetails.length);
console.log("Tragedy Terms Count:", result.tragedyTerms.length);
console.log("Characters Count:", result.characters.length);
console.log("Themes Count:", result.themes.length);
console.log("Summaries Count:", result.summaries.length);
