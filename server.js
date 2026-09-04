import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini SDK
let aiClient = null;
function getAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en las variables de entorno.');
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Health Check & Gemini Status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Gemini Endpoint: Analizar texto y darle coherencia estricta sin añadir información externa
app.post('/api/gemini/analyze', async (req, res) => {
  try {
    const { text, mode = 'coherence', customPrompt } = req.body;

    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'El texto a analizar es requerido.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Falta la API Key de Gemini. Por favor proporciona GEMINI_API_KEY en la configuración del proyecto.'
      });
    }

    const ai = getAI();

    let systemInstruction = '';
    let userMessage = '';

    if (mode === 'single_block') {
      // Coherencia para un solo bloque o párrafo seleccionado
      systemInstruction = `Eres un asistente de redacción para apuntes de estudio digitales.
REGLAS ESTRICTAS:
1. ACTÚA EXCLUSIVAMENTE CON EL TEXTO QUE TE PROPORCIONA EL USUARIO.
2. NO SUMES NINGUNA INFORMACIÓN EXTERNA. No agregues fechas, datos, teorías ni opiniones que no estén presentes en el texto original.
3. Solo analiza el texto, corrige la ortografía y sintaxis, y dale máxima coherencia, fluidez y claridad lógica.
4. Mantén los términos importantes destacados con negritas (**término**).
5. No agregues saludos ni comentarios, entrega únicamente el texto mejorado.`;

      userMessage = `Por favor analiza el siguiente texto y dale coherencia y claridad estricta sin sumar nada nuevo:\n\n${text}`;
    } else {
      // Modo apunte completo: estructuración y coherencia
      systemInstruction = `Eres un asistente especializado en apuntes y notas de estudio digitales estilo GoodNotes y Canva.
REGLA DE ORO OBLIGATORIA:
1. ACTÚA ÚNICAMENTE CON EL TEXTO QUE TE PROPORCIONA EL USUARIO.
2. NO SUMES NADA DE INFORMACIÓN EXTERNA. No inventes datos, antecedentes ni hechos que no estén en el texto proporcionado.
3. Tu objetivo es:
   - Analizar el texto del usuario.
   - Darle máxima coherencia, orden lógico y claridad didáctica.
   - Corregir errores gramaticales, ortográficos y de redacción.
   - Estructurar el contenido en un formato limpio para apuntes de estudio:
     * Título principal claro extraído del texto
     * Secciones lógicas encabezadas con '### '
     * Ideas y conceptos en viñetas '* '
     * Conceptos clave destacados con negrita '**término clave**'
     * Si el texto tiene definiciones, agrúpalas claramente
     * Un breve resumen o síntesis final basado EXCLUSIVAMENTE en lo dicho por el usuario.
4. Responde únicamente con el apunte estructurado en Markdown, sin introducciones ni despedidas.`;

      userMessage = customPrompt 
        ? `${customPrompt}\n\nTexto original del usuario:\n${text}`
        : `Analiza el siguiente texto de estudio y dale coherencia y estructura de apunte digital sin inventar ni sumar información ajena:\n\n${text}`;
    }

    let response;
    let usedModel = 'gemini-3.8-flash';

    try {
      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: userMessage,
        config: {
          systemInstruction,
          temperature: 0.15, // Muy baja temperatura para evitar inventos
        }
      });
    } catch (primaryError) {
      console.warn('gemini-3.8-flash retry with fallback to gemini-3.1-flash-lite:', primaryError.message);
      usedModel = 'gemini-3.1-flash-lite';
      response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: userMessage,
        config: {
          systemInstruction,
          temperature: 0.15,
        }
      });
    }

    const outputText = response.text || '';

    res.json({
      success: true,
      text: outputText,
      model: usedModel
    });
  } catch (error) {
    console.error('Error in /api/gemini/analyze:', error);
    res.status(500).json({
      error: error.message || 'Error al procesar la solicitud con Gemini API.'
    });
  }
});

// Gemini Endpoint: Transcribir escritura a mano alzada (Ink OCR) a texto digital estructurado
app.post('/api/gemini/handwriting-ocr', async (req, res) => {
  try {
    const { image, prompt } = req.body;

    if (!image || typeof image !== 'string') {
      return res.status(400).json({ error: 'Se requiere la imagen de los trazos manuscritos en base64.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Falta la API Key de Gemini. Por favor proporciona GEMINI_API_KEY en la configuración.'
      });
    }

    // Extract base64 payload
    const base64Data = image.replace(/^data:image\/\w+;base64,/, '');

    const ai = getAI();

    const imagePart = {
      inlineData: {
        mimeType: 'image/png',
        data: base64Data,
      },
    };

    const instructionText = prompt || `Eres un transcriptor de alta precisión especializado en escritura manuscrita de apuntes de estudio, notas, diagramas y listas.
REGLAS:
1. Transcribe con exactitud el texto o palabras escritas a mano que aparecen en la imagen.
2. Si hay listas, viñetas o títulos, mantén su estructura clara.
3. Si hay fórmulas matemáticas, escribe los símbolos correctos (ej: x², ∑, √, etc.).
4. Corrige la ortografía si una palabra manuscrita es evidente, pero no inventes palabras ni sumes contenido ajeno.
5. Devuelve ÚNICAMENTE el texto reconocido, sin introducciones, sin saludos ni notas explicativas.`;

    const textPart = {
      text: instructionText,
    };

    let response;
    let usedModel = 'gemini-3.8-flash';

    try {
      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
          temperature: 0.1,
        }
      });
    } catch (primaryError) {
      console.warn('Fallback to gemini-3.1-flash-lite for handwriting ocr:', primaryError.message);
      usedModel = 'gemini-3.1-flash-lite';
      response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: { parts: [imagePart, textPart] },
        config: {
          temperature: 0.1,
        }
      });
    }

    const transcribedText = response.text ? response.text.trim() : '';

    res.json({
      success: true,
      text: transcribedText,
      model: usedModel
    });
  } catch (error) {
    console.error('Error in /api/gemini/handwriting-ocr:', error);
    res.status(500).json({
      error: error.message || 'Error al transcribir la escritura a mano con Gemini.'
    });
  }
});

// Gemini Endpoint: Live Real-Time Word & Stroke OCR (Fast Recognition for in-canvas conversion)
app.post('/api/gemini/quick-stroke-ocr', async (req, res) => {
  try {
    const { image, tool = 'pencil' } = req.body;

    if (!image || typeof image !== 'string') {
      return res.status(400).json({ error: 'Se requiere la imagen del trazo recortado en base64.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Falta la API Key de Gemini. Por favor proporciona GEMINI_API_KEY en la configuración.'
      });
    }

    const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
    const ai = getAI();

    const imagePart = {
      inlineData: {
        mimeType: 'image/png',
        data: base64Data,
      },
    };

    const textPart = {
      text: `Eres un reconocedor ultra-rápido de caligrafía y escritura a mano alzada para apuntes digitales.
El usuario acaba de dibujar trazos a mano alzada con una herramienta (${tool}) y espera que se convierta en texto tipográfico editable al instante.
REGLAS ESTRICTAS:
1. Lee y transcribe con precisión quirúrgica la palabra o frase corta que aparece dibujada (por ejemplo: "pan", "nota 1", "resumen", "Sófocles", "Edipo", etc.).
2. Si el trazo es una palabra única como "pan", responde exactamente esa palabra: pan.
3. Conserva tildes, signos de puntuación (?, !, :) y mayúsculas si son evidentes.
4. Responde ÚNICAMENTE con el texto transcrito. NO pongas comillas, NO des explicaciones, NO agregues markdown.`,
    };

    let response;
    let usedModel = 'gemini-3.8-flash';

    try {
      response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
          temperature: 0.05,
        }
      });
    } catch (primaryError) {
      console.warn('Fallback to gemini-3.1-flash-lite for quick stroke ocr:', primaryError.message);
      usedModel = 'gemini-3.1-flash-lite';
      response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: { parts: [imagePart, textPart] },
        config: {
          temperature: 0.05,
        }
      });
    }

    const cleanText = (response.text || '').trim().replace(/^["'`]|["'`]$/g, '');

    res.json({
      success: true,
      text: cleanText,
      model: usedModel
    });
  } catch (error) {
    console.error('Error in /api/gemini/quick-stroke-ocr:', error);
    res.status(500).json({
      error: error.message || 'Error al reconocer el trazo en tiempo real.'
    });
  }
});

// ══════════════════════════════════════════════════════════════════
// GOOGLE DRIVE REAL INTEGRATION ENDPOINTS (REST PROXY WITH BEARER)
// ══════════════════════════════════════════════════════════════════
function getBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.substring(7).trim();
}

const DRIVE_FOLDER_NAME = 'Apuntes Jonsu Studio';

async function getOrCreateJonsuFolder(token) {
  // Check if folder exists
  const query = encodeURIComponent(`name='${DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!searchRes.ok) {
    const errText = await searchRes.text();
    throw new Error(`Error al buscar carpeta en Drive: ${searchRes.status} ${errText}`);
  }

  const searchData = await searchRes.json();
  if (searchData.files && searchData.files.length > 0) {
    return searchData.files[0].id;
  }

  // Create folder
  const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: DRIVE_FOLDER_NAME,
      mimeType: 'application/vnd.google-apps.folder',
      description: 'Carpeta dedicada para cuadernos, notas y copias de seguridad de Apuntes Jonsu'
    })
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Error al crear carpeta en Drive: ${createRes.status} ${errText}`);
  }

  const createdFolder = await createRes.json();
  return createdFolder.id;
}

// 1. List files in Apuntes Jonsu Studio folder
app.get('/api/drive/files', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const folderId = await getOrCreateJonsuFolder(token);
    const query = encodeURIComponent(`'${folderId}' in parents and trashed=false`);
    const driveRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,mimeType,size,modifiedTime,createdTime,description,properties)&orderBy=modifiedTime desc`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!driveRes.ok) {
      const errText = await driveRes.text();
      return res.status(driveRes.status).json({ error: errText });
    }

    const data = await driveRes.json();
    res.json({ success: true, folderId, files: data.files || [] });
  } catch (error) {
    console.error('Error in /api/drive/files:', error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Save/Upload Note JSON and Activity Log to Google Drive
app.post('/api/drive/save', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const { filename, noteData, description = 'Apunte digital creado en Apuntes Jonsu' } = req.body;
    if (!filename || !noteData) {
      return res.status(400).json({ error: 'filename y noteData son requeridos.' });
    }

    const folderId = await getOrCreateJonsuFolder(token);

    // Check if a file with this name already exists in the folder
    const checkQuery = encodeURIComponent(`'${folderId}' in parents and name='${filename}' and trashed=false`);
    const checkRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${checkQuery}&fields=files(id,name)`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    let existingFileId = null;
    if (checkRes.ok) {
      const checkData = await checkRes.json();
      if (checkData.files && checkData.files.length > 0) {
        existingFileId = checkData.files[0].id;
      }
    }

    const boundary = '-------314159265358979323846';
    const delimiter = `\r\n--${boundary}\r\n`;
    const closeDelimiter = `\r\n--${boundary}--`;

    const metadata = {
      name: filename,
      description,
      mimeType: 'application/json',
      ...(!existingFileId ? { parents: [folderId] } : {})
    };

    const contentString = typeof noteData === 'string' ? noteData : JSON.stringify(noteData, null, 2);

    const multipartRequestBody =
      delimiter +
      'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify(metadata) +
      delimiter +
      'Content-Type: application/json\r\n\r\n' +
      contentString +
      closeDelimiter;

    const url = existingFileId
      ? `https://www.googleapis.com/upload/drive/v3/files/${existingFileId}?uploadType=multipart`
      : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';

    const method = existingFileId ? 'PATCH' : 'POST';

    const uploadRes = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`
      },
      body: multipartRequestBody
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      return res.status(uploadRes.status).json({ error: `Fallo al guardar en Google Drive: ${errText}` });
    }

    const fileResult = await uploadRes.json();

    // Auto-record activity in Drive
    try {
      await recordDriveActivity(token, folderId, {
        action: existingFileId ? 'Actualización de apunte' : 'Guardado en Drive',
        title: noteData.title || filename,
        fileId: fileResult.id,
        timestamp: new Date().toISOString()
      });
    } catch (actErr) {
      console.warn('Could not record activity to Drive:', actErr.message);
    }

    res.json({
      success: true,
      file: fileResult,
      isUpdate: !!existingFileId,
      message: `Apunte guardado exitosamente en Google Drive: ${filename}`
    });
  } catch (error) {
    console.error('Error in /api/drive/save:', error);
    res.status(500).json({ error: error.message });
  }
});

// Helper: Record Activity in user's Drive folder
const ACTIVITY_FILENAME = 'apuntes_jonsu_actividad.json';

async function recordDriveActivity(token, folderId, newEvent) {
  // Look for existing activity file
  const q = encodeURIComponent(`'${folderId}' in parents and name='${ACTIVITY_FILENAME}' and trashed=false`);
  const sRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id)`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  let activityList = [];
  let fileId = null;

  if (sRes.ok) {
    const sData = await sRes.json();
    if (sData.files && sData.files.length > 0) {
      fileId = sData.files[0].id;
      const getRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (getRes.ok) {
        try {
          activityList = await getRes.json();
        } catch (e) {
          activityList = [];
        }
      }
    }
  }

  activityList.unshift(newEvent);
  if (activityList.length > 100) activityList = activityList.slice(0, 100);

  const boundary = '-------act_boundary_98765';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const meta = {
    name: ACTIVITY_FILENAME,
    description: 'Historial y registro de actividad del usuario en Apuntes Jonsu',
    mimeType: 'application/json',
    ...(!fileId ? { parents: [folderId] } : {})
  };

  const body =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(meta) +
    delimiter +
    'Content-Type: application/json\r\n\r\n' +
    JSON.stringify(activityList, null, 2) +
    closeDelimiter;

  const url = fileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart`
    : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';

  await fetch(url, {
    method: fileId ? 'PATCH' : 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': `multipart/related; boundary=${boundary}`
    },
    body
  });
}

// 3. Fetch Activity Log from Google Drive
app.get('/api/drive/activity', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const folderId = await getOrCreateJonsuFolder(token);
    const q = encodeURIComponent(`'${folderId}' in parents and name='${ACTIVITY_FILENAME}' and trashed=false`);
    const sRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id)`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!sRes.ok) return res.json({ success: true, activities: [] });

    const sData = await sRes.json();
    if (!sData.files || sData.files.length === 0) {
      return res.json({ success: true, activities: [] });
    }

    const fileId = sData.files[0].id;
    const contentRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!contentRes.ok) return res.json({ success: true, activities: [] });
    const activities = await contentRes.json();
    res.json({ success: true, activities });
  } catch (error) {
    console.error('Error in /api/drive/activity:', error);
    res.status(500).json({ error: error.message });
  }
});

// 4. Download file from Google Drive
app.get('/api/drive/get/:fileId', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const { fileId } = req.params;
    const driveRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!driveRes.ok) {
      const errText = await driveRes.text();
      return res.status(driveRes.status).json({ error: errText });
    }

    const fileContent = await driveRes.text();
    res.setHeader('Content-Type', 'application/json');
    res.send(fileContent);
  } catch (error) {
    console.error('Error in /api/drive/get:', error);
    res.status(500).json({ error: error.message });
  }
});

// 5. Delete file from Google Drive (Mandatory explicit endpoint)
app.delete('/api/drive/delete/:fileId', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const { fileId } = req.params;
    const deleteRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!deleteRes.ok) {
      const errText = await deleteRes.text();
      return res.status(deleteRes.status).json({ error: errText });
    }

    res.json({ success: true, message: 'Archivo eliminado de Google Drive.' });
  } catch (error) {
    console.error('Error in /api/drive/delete:', error);
    res.status(500).json({ error: error.message });
  }
});

// 6. Append custom Activity event to Google Drive
app.post('/api/drive/log-activity', async (req, res) => {
  try {
    const token = getBearerToken(req);
    if (!token) return res.status(401).json({ error: 'Token de acceso no proporcionado.' });

    const { action, detail, title } = req.body;
    if (!action) return res.status(400).json({ error: 'Acción requerida' });

    const folderId = await getOrCreateJonsuFolder(token);
    await recordDriveActivity(token, folderId, {
      action,
      detail: detail || '',
      title: title || 'Apunte Jonsu',
      timestamp: new Date().toISOString()
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error in /api/drive/log-activity:', error);
    res.status(500).json({ error: error.message });
  }
});

// Serve static files from root
app.use(express.static(__dirname));

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

