/**
 * ══════════════════════════════════════════════════════════════════════
 * APUNTES JONSU — CANVA & GOODNOTES STUDIO A4 ENGINE
 * 3-Mode Action Bar (Mover, Editar, Resaltar) • Targeted Typography Engine
 * ══════════════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- STATE ---
  let currentZoom = 0.85;
  let pageCount = 1;
  let maxZIndex = 30;
  let selectedElement = null;
  let currentOrientation = 'vertical';
  let currentGridMode = '06'; // '05' (5mm), '06' (6mm), '07' (7mm)
  let currentTheme = 'pink';
  let currentPattern = 'grid';
  let currentBoxStyle = 'direct';
  let currentAutoDesign = 'airplaneslatte';
  let currentLayout = 'literature';
  let currentFontFamily = "'Patrick Hand', cursive";
  let currentFontScope = 'element'; // 'selection', 'element', 'titles', 'subtitles', 'body', 'all'
  let currentActionMode = 'edit'; // 'move', 'edit', 'highlight'
  let currentSavedNoteData = null;

  // Text Selection State
  let currentSavedRange = null;

  // Drag & Resize State
  let activeDragBlock = null;
  let isDraggingBlock = false;
  let isResizingBlock = false;
  let dragOriginSheet = null;
  let dragOriginSubarea = null;
  let dragBlockWidth = 0;
  let dragBlockHeight = 0;
  let grabOffsetX = 0;
  let grabOffsetY = 0;
  let initialPointerX = 0;
  let initialPointerY = 0;
  let blockStartWidth = 0;
  let blockStartHeight = 0;

  // Drawing Canvas State
  let isDrawingMode = false;
  let isDrawing = false;
  let drawTool = 'brush';
  let drawColor = '#fde047';
  let drawWidth = 14;
  let inkStrokes = [];

  // --- DOM ELEMENTS ---
  const pagesContainer = document.getElementById('pagesContainer');
  const noteCanvas = document.getElementById('noteCanvas');
  const canvasElementsArea = document.getElementById('canvasElementsArea');
  const canvasPane = document.getElementById('canvasPane');
  const drawingCanvas = document.getElementById('drawingCanvas');
  const drawingToolbar = document.getElementById('drawingToolbar');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');

  // 3-Mode Action Capsule
  const modeBtnMove = document.getElementById('modeBtnMove');
  const modeBtnEdit = document.getElementById('modeBtnEdit');
  const modeBtnHighlight = document.getElementById('modeBtnHighlight');
  const propSetMove = document.getElementById('propSetMove');
  const propSetEdit = document.getElementById('propSetEdit');
  const propSetHighlight = document.getElementById('propSetHighlight');

  // Floating Text Selection Toolbar
  const floatingTextToolbar = document.getElementById('floatingTextToolbar');
  const inlineFontFamily = document.getElementById('inlineFontFamily');
  const inlineBoldBtn = document.getElementById('inlineBoldBtn');
  const inlineItalicBtn = document.getElementById('inlineItalicBtn');
  const inlineUnderlineBtn = document.getElementById('inlineUnderlineBtn');
  const inlineClearHlBtn = document.getElementById('inlineClearHlBtn');

  // Canva Left Dock & Drawer
  const canvaDockBtns = document.querySelectorAll('.canva-dock-btn');
  const canvaDrawer = document.getElementById('canvaDrawer');
  const drawerTitle = document.getElementById('drawerTitle');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const toggleDrawerBtn = document.getElementById('toggleDrawerBtn');
  const drawerDesignsList = document.getElementById('drawerDesignsList');
  const drawerLayoutsList = document.getElementById('drawerLayoutsList');
  const drawerPatternsList = document.getElementById('drawerPatternsList');
  const drawerThemesList = document.getElementById('drawerThemesList');
  const drawerFontLibraryList = document.getElementById('drawerFontLibraryList');
  const rawTextInput = document.getElementById('rawTextInput');
  const generateAiNoteBtn = document.getElementById('generateAiNoteBtn');
  const clearRawTextBtn = document.getElementById('clearRawTextBtn');
  const drawerLoadSampleBtn = document.getElementById('drawerLoadSampleBtn');
  const sideImagePolaroidInput = document.getElementById('sideImagePolaroidInput');
  const sideImagePngStickerInput = document.getElementById('sideImagePngStickerInput');
  const drawerToggleDrawBtn = document.getElementById('drawerToggleDrawBtn');

  // Canva Top Bar
  const noteTitleInput = document.getElementById('noteTitleInput');
  const btnUndo = document.getElementById('btnUndo');
  const btnRedo = document.getElementById('btnRedo');
  const topGridSizeSelector = document.getElementById('topGridSizeSelector');
  const btnLayoutVertical = document.getElementById('btnLayoutVertical');
  const btnLayoutHorizontal = document.getElementById('btnLayoutHorizontal');
  const topAddPageBtn = document.getElementById('topAddPageBtn');
  const btnAddPageBottom = document.getElementById('btnAddPageBottom');
  const btnZoomOut = document.getElementById('btnZoomOut');
  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomFit = document.getElementById('btnZoomFit');
  const topZoomSelector = document.getElementById('topZoomSelector');

  // Export Dropdown
  const exportMenuBtn = document.getElementById('exportMenuBtn');
  const exportDropdown = document.getElementById('exportDropdown');
  const exportPrintBtn = document.getElementById('exportPrintBtn');
  const exportPdfBtn = document.getElementById('exportPdfBtn');
  const exportPngBtn = document.getElementById('exportPngBtn');
  const exportDriveDirectBtn = document.getElementById('exportDriveDirectBtn');

  // Contextual Canva Property Bar
  const ctxFontScope = document.getElementById('ctxFontScope');
  const ctxFontFamily = document.getElementById('ctxFontFamily');
  const ctxFontDown = document.getElementById('ctxFontDown');
  const ctxFontUp = document.getElementById('ctxFontUp');
  const ctxFontSizeDisplay = document.getElementById('ctxFontSizeDisplay');
  const ctxBoxStyle = document.getElementById('ctxBoxStyle');
  const ctxOpacitySlider = document.getElementById('ctxOpacitySlider');
  const ctxOpacityValue = document.getElementById('ctxOpacityValue');
  const ctxDuplicateBtn = document.getElementById('ctxDuplicateBtn');
  const ctxDeleteBtn = document.getElementById('ctxDeleteBtn');
  const ctxBringForwardBtn = document.getElementById('ctxBringForwardBtn');
  const ctxSendBackwardBtn = document.getElementById('ctxSendBackwardBtn');

  // Google Drive Modal
  const googleDriveModal = document.getElementById('googleDriveModal');
  const closeDriveModalBtn = document.getElementById('closeDriveModalBtn');
  const sidebarExportDriveBtn = document.getElementById('sidebarExportDriveBtn');
  const sidebarImportDriveBtn = document.getElementById('sidebarImportDriveBtn');
  const driveSaveJonsuBtn = document.getElementById('driveSaveJonsuBtn');
  const driveFileInput = document.getElementById('driveFileInput');

  // Drawing Tools
  const penToolBtn = document.getElementById('penToolBtn');
  const brushToolBtn = document.getElementById('brushToolBtn');
  const eraserToolBtn = document.getElementById('eraserToolBtn');
  const drawStrokeSlider = document.getElementById('drawStrokeSlider');
  const clearDrawingCanvasBtn = document.getElementById('clearDrawingCanvasBtn');
  const closeDrawingModeBtn = document.getElementById('closeDrawingModeBtn');

  // ══════════════════════════════════════════════════════════════════
  // 1. EXTENSIVE HANDWRITING & STUDYGRAM FONTS
  // ══════════════════════════════════════════════════════════════════
  const FONT_LIBRARY = [
    { name: 'Patrick Hand', family: "'Patrick Hand', cursive", desc: 'Estilo clásico de apuntes aesthetic', sample: 'Apuntes de Literatura & Ciencias' },
    { name: 'Permanent Marker', family: "'Permanent Marker', cursive", desc: 'Rotulador grueso para títulos impactantes', sample: 'TITULO PRINCIPAL DESTACADO' },
    { name: 'Caveat', family: "'Caveat', cursive", desc: 'Cursiva fluida y caligráfica natural', sample: 'Concepto clave y anotaciones al margen' },
    { name: 'Kalam', family: "'Kalam', cursive", desc: 'Trazo de pluma fina escolar', sample: 'Definiciones precisas y fórmulas' },
    { name: 'Indie Flower', family: "'Indie Flower', cursive", desc: 'Trazo desenfadado y juvenil', sample: 'Ideas principales y recordatorios' },
    { name: 'Shadows Into Light', family: "'Shadows Into Light', cursive", desc: 'Letra fina y elegante con aire libre', sample: 'Resumen estructurado de estudio' },
    { name: 'Architects Daughter', family: "'Architects Daughter', cursive", desc: 'Letra arquitectónica / técnica', sample: 'Diagramas, planos y pasos numerados' },
    { name: 'Gloria Hallelujah', family: "'Gloria Hallelujah', cursive", desc: 'Tiza y pizarra con personalidad', sample: 'Puntos importantes de examen' },
    { name: 'Schoolbell', family: "'Schoolbell', cursive", desc: 'Caligrafía de cuaderno de notas', sample: 'Ejemplos prácticos y glosario' },
    { name: 'Reenie Beanie', family: "'Reenie Beanie', cursive", desc: 'Trazado fino de notas rápidas', sample: 'Observaciones breves y tips' },
    { name: 'Covered By Your Grace', family: "'Covered By Your Grace', cursive", desc: 'Manuscrita estilizada vertical', sample: 'Guía de repaso rápida' },
    { name: 'Amatic SC', family: "'Amatic SC', cursive", desc: 'Mayúsculas condensadas artísticas', sample: 'ENCABEZADOS Y SECCIONES' },
    { name: 'Gaegu', family: "'Gaegu', cursive", desc: 'Redondeada kawaii tipo bullet journal', sample: 'Notas organizadas y limpias' },
    { name: 'Plus Jakarta Sans', family: "'Plus Jakarta Sans', sans-serif", desc: 'Imprenta moderna y legible', sample: 'Texto académico y tablas' },
    { name: 'Playfair Display', family: "'Playfair Display', serif", desc: 'Serif editorial elegante', sample: 'Obras clásicas y biografías' },
    { name: 'JetBrains Mono', family: "'JetBrains Mono', monospace", desc: 'Monoespaciado técnico y código', sample: 'Algoritmos y datos numéricos' }
  ];

  // ══════════════════════════════════════════════════════════════════
  // 2. DATA: 18 COMPLETE AUTO-DESIGNS WITH WIREFRAME PREVIEWS
  // ══════════════════════════════════════════════════════════════════
  const AUTO_DESIGNS = [
    {
      id: 'airplaneslatte',
      title: 'Aviones & Latte (Contabilidad)',
      subtitle: 'Paper Airplanes Aesthetic',
      badge: 'Aviones + 3 Iconos',
      defaultLayout: 'bento',
      theme: 'yellow',
      pattern: 'grid',
      highlighterColor: '#fde047',
      gridMode: '06',
      mockupBg: '#fefdf0',
      mockupHeader: '#fed7aa',
      mockupBox1: '#fffbeb',
      mockupBox2: '#fef3c7',
      description: 'Banner crema con aviones de papel vectoriales, trío de iconos y tonos café suave.'
    },
    {
      id: 'bluegridcollage',
      title: 'Cuadrícula Azul & Estrellas',
      subtitle: 'Modo de Producción',
      badge: 'Estrellas + Barras',
      defaultLayout: 'textonly',
      theme: 'blue',
      pattern: 'grid',
      highlighterColor: '#38bdf8',
      gridMode: '06',
      mockupBg: '#f4faff',
      mockupHeader: '#0284c7',
      mockupBox1: '#e0f2fe',
      mockupBox2: '#bae6fd',
      description: 'Banner de recorte azul con 3 estrellas y barras sólidas para subtítulos.'
    },
    {
      id: 'pistachionormas',
      title: 'Jerarquía Pistacho & Cajas',
      subtitle: 'Normas & Estructuras',
      badge: 'Doble Línea + 4 Cols',
      defaultLayout: 'hierarchy',
      theme: 'sage',
      pattern: 'grid',
      highlighterColor: '#84cc16',
      gridMode: '05',
      mockupBg: '#f2fbf4',
      mockupHeader: '#84cc16',
      mockupBox1: '#f7fee7',
      mockupBox2: '#ecfccb',
      description: 'Encabezado con doble franja verde pistacho, caja central de definición y 4 columnas jerárquicas.'
    },
    {
      id: 'glitterdental',
      title: 'Glitter Washi & Post-it',
      subtitle: 'Peligros & Medicina',
      badge: 'Cinta Glitter + Post-it',
      defaultLayout: 'bento',
      theme: 'yellow',
      pattern: 'grid',
      highlighterColor: '#10b981',
      gridMode: '06',
      mockupBg: '#fefdf0',
      mockupHeader: '#34d399',
      mockupBox1: '#fef9c3',
      mockupBox2: '#dcfce7',
      description: 'Cintas washi tape verde/dorado brillante arriba y abajo con post-it inclinado pegado con cinta.'
    },
    {
      id: 'hardwaretimeline',
      title: 'Evolución Hardware & Bokeh',
      subtitle: 'Línea de Tiempo Serpentine',
      badge: 'Bokeh + 6 Cajas Flechas',
      defaultLayout: 'timeline',
      theme: 'beige',
      pattern: 'grid',
      highlighterColor: '#d97706',
      gridMode: '07',
      mockupBg: '#f8f4ec',
      mockupHeader: '#b45309',
      mockupBox1: '#fffbeb',
      mockupBox2: '#fed7aa',
      description: 'Círculos bokeh dorados con 6 cajas cronológicas enlazadas por flechas curvas.'
    },
    {
      id: 'washipink',
      title: 'Washi Tape & Melocotón',
      subtitle: 'Estilo Studygram Rosa',
      badge: 'Washi Tape + Cards',
      defaultLayout: 'textonly',
      theme: 'pink',
      pattern: 'grid',
      highlighterColor: '#f472b6',
      gridMode: '06',
      mockupBg: '#fff5f6',
      mockupHeader: '#ffded4',
      mockupBox1: '#ffe4e6',
      mockupBox2: '#fecdd3',
      description: 'Encabezado peach con cintas washi tape diagonales, tarjetas redondeadas y detalles pastel.'
    },
    {
      id: 'lavenderboxes',
      title: 'Lavanda & Cajas Cuadradas',
      subtitle: 'Studywithart Aesthetic',
      badge: 'Confeti + Boxes',
      defaultLayout: 'bento',
      theme: 'purple',
      pattern: 'grid-fine',
      highlighterColor: '#c084fc',
      gridMode: '05',
      mockupBg: '#f8f6ff',
      mockupHeader: '#ddd6fe',
      mockupBox1: '#f5f3ff',
      mockupBox2: '#ede9fe',
      description: 'Banner lilac con confeti y cajas estructuradas con resaltador violeta suave.'
    },
    {
      id: 'bubblecoral',
      title: 'Burbujas Coral & Dot Grid',
      subtitle: 'Procesos de Ideación',
      badge: 'Círculos + Dots',
      defaultLayout: 'textonly',
      theme: 'yellow',
      pattern: 'dotted',
      highlighterColor: '#fde047',
      gridMode: '06',
      mockupBg: '#fefdf0',
      mockupHeader: '#fda4af',
      mockupBox1: '#fff1f2',
      mockupBox2: '#ffe4e6',
      description: 'Título sobre 3 círculos coral/rosa superpuestos con papel de puntos punteado.'
    },
    {
      id: 'sagemedical',
      title: 'Esquema Clínico & Círculos',
      subtitle: 'Patología & Medicina',
      badge: 'Círculos + Diagrama',
      defaultLayout: 'table',
      theme: 'sage',
      pattern: 'grid',
      highlighterColor: '#6ee7b7',
      gridMode: '05',
      mockupBg: '#f2fbf4',
      mockupHeader: '#65a30d',
      mockupBox1: '#dcfce7',
      mockupBox2: '#bbf7d0',
      description: 'Título con triple punto verde oliva, estructura de árbol conceptual y resaltadores pastel.'
    },
    {
      id: 'kraftwashi',
      title: 'Papel Kraft & Washi Tape',
      subtitle: 'Crónica & Dark Academia',
      badge: 'Papel Roto + Botánico',
      defaultLayout: 'cornell',
      theme: 'beige',
      pattern: 'lined-margin',
      highlighterColor: '#fdba74',
      gridMode: '07',
      mockupBg: '#f8f4ec',
      mockupHeader: '#dfc5a6',
      mockupBox1: '#fae8d2',
      mockupBox2: '#fed7aa',
      description: 'Banner de papel kraft rasgado con hojas botánicas, recuadro de definición y cinta adhesiva.'
    },
    {
      id: 'literature',
      title: 'Literatura Clásica',
      subtitle: 'Con Autor y Portada de Obra',
      badge: '2 Fotos + Editorial',
      defaultLayout: 'literature',
      theme: 'pink',
      pattern: 'grid',
      highlighterColor: '#f472b6',
      gridMode: '06',
      mockupBg: '#fff5f6',
      mockupHeader: '#f472b6',
      mockupBox1: '#ffe4e6',
      mockupBox2: '#fecdd3',
      description: 'Layout de Literatura con slots para imagen del autor y portada del libro.'
    },
    {
      id: 'inquerito',
      title: 'Manuscrito en Cuadrícula',
      subtitle: 'Escritura Directa',
      badge: 'Pills & Calligraphy',
      defaultLayout: 'textonly',
      theme: 'yellow',
      pattern: 'grid',
      highlighterColor: '#fdba74',
      gridMode: '06',
      mockupBg: '#fefdf0',
      mockupHeader: '#fde047',
      mockupBox1: '#fef9c3',
      mockupBox2: '#fef08a',
      description: 'Letra cursiva grande escrita directamente sobre la cuadrícula con resaltador pastel cálido.'
    },
    {
      id: 'enzymes',
      title: 'Medicina & Ciencias',
      subtitle: 'Biología y Enzimas',
      badge: 'Science Badges',
      defaultLayout: 'bento',
      theme: 'sage',
      pattern: 'grid',
      highlighterColor: '#6ee7b7',
      gridMode: '06',
      mockupBg: '#f2fbf4',
      mockupHeader: '#166534',
      mockupBox1: '#dcfce7',
      mockupBox2: '#bbf7d0',
      description: 'Bento Grid modular y tema verde salvia botánico para diagramas científicos.'
    },
    {
      id: 'physiology',
      title: 'Fisiología Pro (Tabla)',
      subtitle: 'Action Potentials',
      badge: 'Matriz Comparativa',
      defaultLayout: 'table',
      theme: 'beige',
      pattern: 'grid-fine',
      highlighterColor: '#fdba74',
      gridMode: '06',
      mockupBg: '#f8f4ec',
      mockupHeader: '#9a3412',
      mockupBox1: '#ffedd5',
      mockupBox2: '#fed7aa',
      description: 'Matriz Comparativa estructurada con café latte y papel milimetrado.'
    },
    {
      id: 'psychology',
      title: 'Psicología & Mente',
      subtitle: 'Mapas & Ramas',
      badge: 'Mindmap Central',
      defaultLayout: 'mindmap',
      theme: 'purple',
      pattern: 'dotted',
      highlighterColor: '#c084fc',
      gridMode: '06',
      mockupBg: '#f8f6ff',
      mockupHeader: '#6b21a8',
      mockupBox1: '#f3e8ff',
      mockupBox2: '#e9d5ff',
      description: 'Mapa Mental con ramas y tema lavanda para retención visual.'
    },
    {
      id: 'history',
      title: 'Historia & Épocas',
      subtitle: 'Línea de Tiempo',
      badge: 'Timeline + Citas',
      defaultLayout: 'cornell',
      theme: 'beige',
      pattern: 'lined-margin',
      highlighterColor: '#fdba74',
      gridMode: '07',
      mockupBg: '#f8f4ec',
      mockupHeader: '#451a03',
      mockupBox1: '#ffedd5',
      mockupBox2: '#fed7aa',
      description: 'Formato Cornell con pergamino antiguo y renglón con margen rojo.'
    },
    {
      id: 'cornell',
      title: 'Dark Academia (Cornell)',
      subtitle: 'Resumen & Glosario',
      badge: 'Sidebar + Notas',
      defaultLayout: 'cornell',
      theme: 'dark',
      pattern: 'cornell',
      highlighterColor: '#38bdf8',
      gridMode: '06',
      mockupBg: '#1e293b',
      mockupHeader: '#0284c7',
      mockupBox1: '#0f172a',
      mockupBox2: '#334155',
      description: 'Formato Cornell dividido para estudio profundo con modo nocturno.'
    },
    {
      id: 'bujo',
      title: 'Bullet Journal (Kawaii)',
      subtitle: 'Stickers & Dotted',
      badge: 'Dotted & Pastel',
      defaultLayout: 'textonly',
      theme: 'pink',
      pattern: 'dotted',
      highlighterColor: '#f472b6',
      gridMode: '06',
      mockupBg: '#fff5f6',
      mockupHeader: '#f472b6',
      mockupBox1: '#ffe4e6',
      mockupBox2: '#fecdd3',
      description: 'Papel punteado bullet journal con estética limpia y minimalista.'
    }
  ];

  // ══════════════════════════════════════════════════════════════════
  // 3. DATA: 8 DISTINCT STRUCTURAL LAYOUTS WITH WIREFRAME DIAGRAMS
  // ══════════════════════════════════════════════════════════════════
  const LAYOUTS = [
    {
      id: 'literature',
      name: '🏛️ Clásico Literario',
      badge: '2 Slots Top + 2 Cols',
      desc: 'Columna izquierda con slots para Busto del Autor y Portada de Obra + 2 columnas de Biografía y Análisis.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-1/2 mx-auto bg-rose-400 rounded-sm"></div>
          <div class="grid grid-cols-12 gap-1 flex-1 my-1">
            <div class="col-span-4 flex flex-col gap-0.5">
              <div class="flex-1 bg-amber-200/80 rounded border border-dashed border-amber-400 flex items-center justify-center text-[7px] text-amber-900 font-bold">Autor</div>
              <div class="flex-1 bg-amber-200/80 rounded border border-dashed border-amber-400 flex items-center justify-center text-[7px] text-amber-900 font-bold">Portada</div>
            </div>
            <div class="col-span-8 flex flex-col gap-0.5">
              <div class="flex-1 bg-slate-200 rounded p-0.5 space-y-0.5">
                <div class="h-1 w-3/4 bg-slate-400 rounded"></div>
                <div class="h-1 w-full bg-slate-300 rounded"></div>
              </div>
              <div class="flex-1 bg-slate-200 rounded p-0.5 space-y-0.5">
                <div class="h-1 w-1/2 bg-slate-400 rounded"></div>
                <div class="h-1 w-full bg-slate-300 rounded"></div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3">
            <div class="bg-rose-100 border border-rose-300 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'literature_moodboard',
      name: '✨ Moodboard Aesthetic (2 Fotos Grandes)',
      badge: '2 Polaroid Top + Cards',
      desc: '2 fotos polaroid destacadas arriba (Autor y Libro) con cuadrícula estética de personajes y análisis.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-1/2 mx-auto bg-purple-400 rounded-sm"></div>
          <div class="grid grid-cols-2 gap-1 h-7 my-1">
            <div class="bg-purple-100 border border-purple-300 rounded flex items-center justify-center text-[6px] font-bold text-purple-900">Autor</div>
            <div class="bg-purple-100 border border-purple-300 rounded flex items-center justify-center text-[6px] font-bold text-purple-900">Libro</div>
          </div>
          <div class="grid grid-cols-2 gap-1 flex-1">
            <div class="bg-slate-100 rounded p-0.5 space-y-0.5"><div class="h-1 w-full bg-purple-300 rounded"></div></div>
            <div class="bg-slate-100 rounded p-0.5 space-y-0.5"><div class="h-1 w-full bg-purple-300 rounded"></div></div>
          </div>
        </div>
      `
    },
    {
      id: 'literature_vintage',
      name: '📜 Pergamino Romántico (2 Fotos Washi)',
      badge: 'Washi Tape + Citas',
      desc: 'Formato clásico vintage con slots de fotos decorados con washi tape y cajas de citas dramáticas.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-2/3 mx-auto bg-amber-600 rounded-sm"></div>
          <div class="grid grid-cols-12 gap-1 flex-1 my-1">
            <div class="col-span-5 bg-amber-100 border border-amber-400 rounded flex flex-col items-center justify-center text-[6px] text-amber-900 font-bold p-0.5">
              <span>Autor</span>
              <div class="w-full h-px bg-amber-300 my-0.5"></div>
              <span>Obra</span>
            </div>
            <div class="col-span-7 bg-amber-50 rounded p-0.5 space-y-0.5">
              <div class="h-1 w-full bg-amber-400 rounded"></div>
              <div class="h-1 w-3/4 bg-amber-300 rounded"></div>
              <div class="h-1 w-full bg-amber-300 rounded"></div>
            </div>
          </div>
          <div class="h-3 bg-amber-200/90 rounded border border-amber-400"></div>
        </div>
      `
    },
    {
      id: 'literature_split',
      name: '🎭 Teatro & Éxodo (2 Fotos Separadas)',
      badge: '1 Foto Top + 1 Foto Éxodo',
      desc: 'Busto del autor al inicio y escena cumbre / portada en la sección de Resumen y Éxodo final.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-1/2 mx-auto bg-rose-500 rounded-sm"></div>
          <div class="grid grid-cols-12 gap-1 my-0.5">
            <div class="col-span-4 bg-rose-100 border border-rose-300 rounded text-[6px] text-center font-bold flex items-center justify-center">Autor</div>
            <div class="col-span-8 bg-slate-100 rounded p-0.5"><div class="h-1 w-full bg-slate-400 rounded"></div></div>
          </div>
          <div class="grid grid-cols-12 gap-1 flex-1">
            <div class="col-span-8 bg-slate-100 rounded p-0.5"><div class="h-1 w-full bg-slate-400 rounded"></div></div>
            <div class="col-span-4 bg-rose-100 border border-rose-300 rounded text-[6px] text-center font-bold flex items-center justify-center">Escena</div>
          </div>
        </div>
      `
    },
    {
      id: 'textonly',
      name: 'Manuscrito en Cuadrícula',
      badge: '2 Columnas Directas',
      desc: 'Escritura directa y limpia sobre el papel cuadriculado en dos columnas equilibradas.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2.5 w-2/3 mx-auto bg-amber-300 rounded-sm"></div>
          <div class="grid grid-cols-2 gap-1.5 flex-1 my-1">
            <div class="bg-amber-50/70 border border-amber-200 rounded p-1 space-y-1">
              <div class="h-1 w-full bg-amber-300/60 rounded"></div>
              <div class="h-1 w-4/5 bg-amber-300/40 rounded"></div>
              <div class="h-1 w-full bg-amber-300/40 rounded"></div>
            </div>
            <div class="bg-amber-50/70 border border-amber-200 rounded p-1 space-y-1">
              <div class="h-1 w-full bg-amber-300/60 rounded"></div>
              <div class="h-1 w-3/4 bg-amber-300/40 rounded"></div>
              <div class="h-1 w-full bg-amber-300/40 rounded"></div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3">
            <div class="bg-amber-100/90 rounded border border-amber-300"></div>
            <div class="bg-amber-200/90 rounded border border-amber-400"></div>
          </div>
        </div>
      `
    },
    {
      id: 'cornell',
      name: 'Método Cornell',
      badge: 'Cue Sidebar + Resumen',
      desc: 'Barra lateral de conceptos clave (210px), cuerpo de notas principal y resumen inferior destacado.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-1/2 mx-auto bg-emerald-400 rounded-sm"></div>
          <div class="grid grid-cols-12 gap-1 flex-1 my-1">
            <div class="col-span-4 bg-emerald-100/80 border-r-2 border-emerald-500 rounded-l p-0.5 space-y-0.5">
              <div class="h-1 w-3/4 bg-emerald-600 rounded"></div>
              <div class="h-1 w-1/2 bg-emerald-500 rounded"></div>
              <div class="h-1 w-2/3 bg-emerald-500 rounded"></div>
            </div>
            <div class="col-span-8 bg-slate-100 rounded-r p-0.5 space-y-0.5">
              <div class="h-1 w-full bg-slate-400 rounded"></div>
              <div class="h-1 w-5/6 bg-slate-300 rounded"></div>
              <div class="h-1 w-full bg-slate-300 rounded"></div>
            </div>
          </div>
          <div class="h-3.5 bg-emerald-200/90 border-t-2 border-emerald-600 rounded-b p-0.5">
            <div class="h-1 w-full bg-emerald-700/60 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'bento',
      name: 'Bento Grid Modular',
      badge: 'Cajas Asimétricas 7/5',
      desc: 'Composición asimétrica estilo Canva y GoodNotes con cajas de diferentes proporciones.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="grid grid-cols-3 gap-0.5 h-3 mb-0.5">
            <div class="bg-amber-100 border border-amber-300 rounded text-[6px] text-center font-bold">1</div>
            <div class="bg-amber-100 border border-amber-300 rounded text-[6px] text-center font-bold">2</div>
            <div class="bg-amber-100 border border-amber-300 rounded text-[6px] text-center font-bold">3</div>
          </div>
          <div class="grid grid-cols-12 gap-1 flex-1">
            <div class="col-span-7 bg-purple-100 border border-purple-300 rounded p-0.5 space-y-0.5">
              <div class="h-1 w-3/4 bg-purple-400 rounded"></div>
              <div class="h-1 w-full bg-purple-300 rounded"></div>
            </div>
            <div class="col-span-5 bg-rose-100 border border-rose-300 rounded p-0.5 space-y-0.5">
              <div class="h-1 w-1/2 bg-rose-400 rounded"></div>
              <div class="h-1 w-full bg-rose-300 rounded"></div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3 mt-0.5">
            <div class="bg-emerald-100 border border-emerald-300 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'mindmap',
      name: 'Mapa Mental & Red',
      badge: 'Nodo Central + Ramas',
      desc: 'Concepto central prominente con tarjetas de derivación ramificadas alrededor.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col items-center justify-between p-1">
          <div class="h-3 w-1/3 bg-purple-500 rounded-full flex items-center justify-center text-[7px] text-white font-bold">Núcleo</div>
          <div class="w-full h-px bg-purple-300 my-0.5 relative">
            <div class="absolute left-1/4 top-0 h-2 w-px bg-purple-300"></div>
            <div class="absolute right-1/4 top-0 h-2 w-px bg-purple-300"></div>
          </div>
          <div class="grid grid-cols-3 gap-1 w-full flex-1">
            <div class="bg-purple-100 border border-purple-300 rounded p-0.5 text-[6px] text-center font-bold text-purple-900">Rama A</div>
            <div class="bg-purple-100 border border-purple-300 rounded p-0.5 text-[6px] text-center font-bold text-purple-900">Rama B</div>
            <div class="bg-purple-100 border border-purple-300 rounded p-0.5 text-[6px] text-center font-bold text-purple-900">Rama C</div>
          </div>
          <div class="grid grid-cols-2 gap-1 w-full h-3 mt-0.5">
            <div class="bg-slate-200 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'table',
      name: 'Matriz & Tabla Comparativa',
      badge: 'Tabla de 3 Columnas',
      desc: 'Tabla comparativa de alta claridad ideal para repasar definiciones, causas y efectos de examen.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-1/2 mx-auto bg-amber-400 rounded-sm"></div>
          <div class="flex-1 bg-white border border-slate-300 rounded my-1 flex flex-col">
            <div class="grid grid-cols-3 bg-amber-100 border-b border-amber-300 text-[6px] font-bold p-0.5 text-center">
              <div>Clave</div>
              <div>Causa</div>
              <div>Efecto</div>
            </div>
            <div class="grid grid-cols-3 flex-1 text-[5px] p-0.5 border-b border-slate-200">
              <div class="border-r border-slate-200 font-bold p-0.5">Item 1</div>
              <div class="border-r border-slate-200 p-0.5">Dato</div>
              <div class="p-0.5">Resultado</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3">
            <div class="bg-amber-50 border border-amber-200 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'timeline',
      name: 'Línea de Tiempo Serpentine',
      badge: '6 Cajas con Flechas',
      desc: 'Disposición cronológica en 6 bloques secuenciales enlazados para historia y evolución.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-2 w-2/3 mx-auto bg-amber-500 rounded-sm"></div>
          <div class="grid grid-cols-3 gap-1 flex-1 my-1">
            <div class="bg-amber-100 border border-amber-400 rounded p-0.5 text-[6px] text-center font-bold">1945</div>
            <div class="bg-amber-100 border border-amber-400 rounded p-0.5 text-[6px] text-center font-bold">1957</div>
            <div class="bg-amber-100 border border-amber-400 rounded p-0.5 text-[6px] text-center font-bold">1964</div>
            <div class="bg-amber-200 border border-amber-500 rounded p-0.5 text-[6px] text-center font-bold">1971</div>
            <div class="bg-amber-200 border border-amber-500 rounded p-0.5 text-[6px] text-center font-bold">1982</div>
            <div class="bg-amber-200 border border-amber-500 rounded p-0.5 text-[6px] text-center font-bold">HOY</div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3">
            <div class="bg-slate-200 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    },
    {
      id: 'hierarchy',
      name: 'Jerarquía de Árbol',
      badge: 'Caja Maestra + 4 Cols',
      desc: 'Caja superior de definición central que se ramifica en 4 columnas organizadas.',
      diagramHtml: `
        <div class="mockup-canvas-box flex flex-col justify-between">
          <div class="h-3 w-3/4 mx-auto bg-lime-300 border border-lime-500 rounded text-[6px] font-bold text-center flex items-center justify-center text-lime-950">Principio Central</div>
          <div class="grid grid-cols-4 gap-0.5 flex-1 my-1">
            <div class="bg-lime-100 border border-lime-300 rounded p-0.5 text-[5px] font-bold text-center text-lime-900">Col 1</div>
            <div class="bg-lime-100 border border-lime-300 rounded p-0.5 text-[5px] font-bold text-center text-lime-900">Col 2</div>
            <div class="bg-lime-100 border border-lime-300 rounded p-0.5 text-[5px] font-bold text-center text-lime-900">Col 3</div>
            <div class="bg-lime-100 border border-lime-300 rounded p-0.5 text-[5px] font-bold text-center text-lime-900">Col 4</div>
          </div>
          <div class="grid grid-cols-2 gap-1 h-3">
            <div class="bg-lime-50 border border-lime-200 rounded"></div>
            <div class="bg-amber-100 border border-amber-300 rounded"></div>
          </div>
        </div>
      `
    }
  ];

  const COLOR_THEMES = [
    { id: 'pink', name: 'Rosa Pastel', swatch: '#f472b6', bg: '#fff5f6' },
    { id: 'sage', name: 'Salvia Botánico', swatch: '#6ee7b7', bg: '#f2fbf4' },
    { id: 'yellow', name: 'Vainilla / Latte', swatch: '#fde047', bg: '#fefdf0' },
    { id: 'purple', name: 'Lavanda Místico', swatch: '#c084fc', bg: '#f8f6ff' },
    { id: 'blue', name: 'Celeste Glaciar', swatch: '#7dd3fc', bg: '#f4faff' },
    { id: 'beige', name: 'Café Dark Academia', swatch: '#fdba74', bg: '#f8f4ec' },
    { id: 'white', name: 'Blanco Puro', swatch: '#a3e635', bg: '#ffffff' },
    { id: 'dark', name: 'Medianoche Dark', swatch: '#38bdf8', bg: '#1e293b' }
  ];

  const PAPER_PATTERNS = [
    { id: 'grid', name: 'Cuadrícula' },
    { id: 'grid-fine', name: 'Milimetrado' },
    { id: 'lined-margin', name: 'Renglón Rojo' },
    { id: 'lined', name: 'Renglón Clásico' },
    { id: 'dotted', name: 'Puntos (Dots)' },
    { id: 'cornell', name: 'Cornell Dividido' },
    { id: 'blank', name: 'Hoja Lisa' }
  ];

  // ══════════════════════════════════════════════════════════════════
  // 4. 3-MODE ACTION SWITCHER (MOVER | EDITAR | RESALTAR)
  // ══════════════════════════════════════════════════════════════════
  function setActionMode(mode) {
    currentActionMode = mode;
    [modeBtnMove, modeBtnEdit, modeBtnHighlight].forEach(b => {
      if (b) {
        b.classList.remove('active', 'bg-blue-600', 'text-white');
        b.classList.add('text-on-surface-variant');
      }
    });

    [propSetMove, propSetEdit, propSetHighlight].forEach(p => {
      if (p) p.classList.add('hidden');
    });

    if (mode === 'move') {
      if (modeBtnMove) {
        modeBtnMove.classList.add('active', 'bg-blue-600', 'text-white');
        modeBtnMove.classList.remove('text-on-surface-variant');
      }
      if (propSetMove) propSetMove.classList.remove('hidden');
      showToast('Modo Mover: Arrastra libremente cualquier bloque');
    } else if (mode === 'edit') {
      if (modeBtnEdit) {
        modeBtnEdit.classList.add('active', 'bg-blue-600', 'text-white');
        modeBtnEdit.classList.remove('text-on-surface-variant');
      }
      if (propSetEdit) propSetEdit.classList.remove('hidden');
    } else if (mode === 'highlight') {
      if (modeBtnHighlight) {
        modeBtnHighlight.classList.add('active', 'bg-blue-600', 'text-white');
        modeBtnHighlight.classList.remove('text-on-surface-variant');
      }
      if (propSetHighlight) propSetHighlight.classList.remove('hidden');
      showToast('Modo Resaltar: Selecciona texto o usa marcadores');
    }
  }

  if (modeBtnMove) modeBtnMove.addEventListener('click', () => setActionMode('move'));
  if (modeBtnEdit) modeBtnEdit.addEventListener('click', () => setActionMode('edit'));
  if (modeBtnHighlight) modeBtnHighlight.addEventListener('click', () => setActionMode('highlight'));

  // ══════════════════════════════════════════════════════════════════
  // 5. INLINE TEXT SELECTION HIGHLIGHTER & TYPOGRAPHY TOOLBAR
  // ══════════════════════════════════════════════════════════════════
  function updateFloatingTextToolbar() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
      return;
    }

    const text = sel.toString().trim();
    if (!text) {
      if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
      return;
    }

    const range = sel.getRangeAt(0);
    const container = range.commonAncestorContainer;
    const editable = (container.nodeType === 1 ? container : container.parentElement).closest('[contenteditable="true"]');
    if (!editable) {
      if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
      return;
    }

    currentSavedRange = range.cloneRange();

    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;

    if (floatingTextToolbar) {
      floatingTextToolbar.style.left = `${Math.max(10, rect.left + rect.width / 2 - 160)}px`;
      floatingTextToolbar.style.top = `${Math.max(10, rect.top - 48)}px`;
      floatingTextToolbar.classList.remove('hidden');
    }
  }

  document.addEventListener('selectionchange', () => {
    setTimeout(updateFloatingTextToolbar, 20);
  });

  document.addEventListener('mousedown', (e) => {
    if (floatingTextToolbar && !floatingTextToolbar.contains(e.target) && !e.target.closest('[contenteditable="true"]')) {
      floatingTextToolbar.classList.add('hidden');
    }
  });

  function applyHighlightColor(color) {
    if (!currentSavedRange) return;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(currentSavedRange);

    recordHistoryState();

    const mark = document.createElement('mark');
    mark.style.setProperty('background-color', color, 'important');
    mark.style.setProperty('color', '#0f172a', 'important');
    mark.style.setProperty('font-weight', '700', 'important');
    mark.style.setProperty('padding', '0', 'important');
    mark.style.setProperty('margin', '0', 'important');
    mark.style.setProperty('display', 'inline', 'important');
    mark.style.setProperty('line-height', 'inherit', 'important');
    mark.style.setProperty('vertical-align', 'baseline', 'important');

    try {
      const fragment = currentSavedRange.extractContents();
      mark.appendChild(fragment);
      currentSavedRange.insertNode(mark);
    } catch (e) {
      document.execCommand('hiliteColor', false, color);
    }

    if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
    saveToLocalStorage();
    showToast('✨ Texto resaltado');
  }

  function removeHighlightFromSelection() {
    if (!currentSavedRange) return;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(currentSavedRange);

    recordHistoryState();

    const range = sel.getRangeAt(0);
    const node = sel.anchorNode;
    const mark = node?.parentElement?.closest('mark') || (node?.nodeType === 1 && node.closest('mark'));

    if (mark) {
      const parent = mark.parentNode;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      mark.remove();
      saveToLocalStorage();
      showToast('Resaltado eliminado');
    } else {
      document.execCommand('removeFormat', false, null);
      saveToLocalStorage();
      showToast('Formato limpiado');
    }
    if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
  }

  // Floating Inline Font Selector for Selected Words
  if (inlineFontFamily) {
    inlineFontFamily.addEventListener('change', (e) => {
      const font = e.target.value;
      if (!font || !currentSavedRange) return;
      applyFontFamilyToSelection(font);
      e.target.value = '';
    });
  }

  function applyFontFamilyToSelection(font) {
    if (!currentSavedRange) return;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(currentSavedRange);

    recordHistoryState();
    const span = document.createElement('span');
    span.style.fontFamily = font;

    try {
      const fragment = currentSavedRange.extractContents();
      span.appendChild(fragment);
      currentSavedRange.insertNode(span);
    } catch (e) {
      document.execCommand('fontName', false, font);
    }

    if (floatingTextToolbar) floatingTextToolbar.classList.add('hidden');
    saveToLocalStorage();
    showToast('Fuente aplicada a la palabra');
  }

  // Floating Highlighter Buttons
  document.querySelectorAll('.inline-hl-btn').forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      applyHighlightColor(btn.getAttribute('data-color'));
    });
  });

  if (inlineBoldBtn) {
    inlineBoldBtn.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      document.execCommand('bold');
      saveToLocalStorage();
    });
  }

  if (inlineItalicBtn) {
    inlineItalicBtn.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      document.execCommand('italic');
      saveToLocalStorage();
    });
  }

  if (inlineUnderlineBtn) {
    inlineUnderlineBtn.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      document.execCommand('underline');
      saveToLocalStorage();
    });
  }

  if (inlineClearHlBtn) {
    inlineClearHlBtn.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      removeHighlightFromSelection();
    });
  }

  // Top Bar Context Highlighter Swatches
  document.querySelectorAll('.ctx-highlight-swatch').forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const hl = btn.getAttribute('data-hl');
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim()) {
        currentSavedRange = sel.getRangeAt(0).cloneRange();
        applyHighlightColor(hl);
      } else if (selectedElement) {
        selectedElement.querySelectorAll('mark, .highlight-marker').forEach(m => m.style.backgroundColor = hl);
        saveToLocalStorage();
        showToast('Color de resaltadores actualizado');
      } else {
        showToast('Selecciona texto con el ratón para resaltarlo');
      }
    });
  });

  const ctxClearHighlightBtn = document.getElementById('ctxClearHighlightBtn');
  if (ctxClearHighlightBtn) {
    ctxClearHighlightBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      removeHighlightFromSelection();
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 6. TARGETED TYPOGRAPHY ENGINE (TITLES, SUBTITLES, BODY, SELECTION)
  // ══════════════════════════════════════════════════════════════════
  if (ctxFontScope) {
    ctxFontScope.addEventListener('change', (e) => {
      currentFontScope = e.target.value;
    });
  }

  function applyScopedFontFamily(fontFamily) {
    currentFontFamily = fontFamily;
    if (ctxFontFamily) ctxFontFamily.value = fontFamily;

    const scope = ctxFontScope ? ctxFontScope.value : 'element';

    if (scope === 'selection') {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim()) {
        currentSavedRange = sel.getRangeAt(0).cloneRange();
        applyFontFamilyToSelection(fontFamily);
        return;
      }
    }

    if (scope === 'titles') {
      document.querySelectorAll('.a4-page-sheet h1, .a4-page-sheet .gn-brush-title-text').forEach(el => {
        el.style.fontFamily = fontFamily;
      });
      showToast('Fuente aplicada a todos los títulos principales');
    } else if (scope === 'subtitles') {
      document.querySelectorAll('.a4-page-sheet h2, .a4-page-sheet h3, .a4-page-sheet h4, .a4-page-sheet .gn-section-header').forEach(el => {
        el.style.fontFamily = fontFamily;
      });
      showToast('Fuente aplicada a todos los subtítulos y encabezados');
    } else if (scope === 'body') {
      document.querySelectorAll('.a4-page-sheet p, .a4-page-sheet li, .a4-page-sheet td, .a4-page-sheet th').forEach(el => {
        el.style.fontFamily = fontFamily;
      });
      showToast('Fuente aplicada al cuerpo de texto y párrafos');
    } else if (scope === 'all') {
      document.querySelectorAll('.a4-page-sheet').forEach(p => p.style.fontFamily = fontFamily);
      document.querySelectorAll('.a4-page-sheet p, .a4-page-sheet li, .a4-page-sheet td, .a4-page-sheet th, .a4-page-sheet h1, .a4-page-sheet h2, .a4-page-sheet h3, .a4-page-sheet h4').forEach(el => {
        if (!el.classList.contains('gn-pill')) el.style.fontFamily = fontFamily;
      });
      showToast('Fuente aplicada a todo el apunte');
    } else {
      // 'element'
      if (selectedElement) {
        selectedElement.style.fontFamily = fontFamily;
        selectedElement.querySelectorAll('p, li, td, th, h1, h2, h3, h4, span').forEach(el => {
          el.style.fontFamily = fontFamily;
        });
        showToast('Fuente aplicada al elemento activo');
      } else {
        document.querySelectorAll('.a4-page-sheet').forEach(p => p.style.fontFamily = fontFamily);
        document.querySelectorAll('.a4-page-sheet p, .a4-page-sheet li, .a4-page-sheet td, .a4-page-sheet th, .a4-page-sheet h1, .a4-page-sheet h2, .a4-page-sheet h3, .a4-page-sheet h4').forEach(el => {
          if (!el.classList.contains('gn-pill')) el.style.fontFamily = fontFamily;
        });
        showToast('Fuente aplicada');
      }
    }

    saveToLocalStorage();
  }

  if (ctxFontFamily) {
    ctxFontFamily.addEventListener('change', (e) => {
      applyScopedFontFamily(e.target.value);
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 7. CANVA DOCK & DRAWER INITIALIZATION (WITH RICH LIVE PREVIEWS)
  // ══════════════════════════════════════════════════════════════════
  function initCanvaDock() {
    canvaDockBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        canvaDockBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const tabId = btn.getAttribute('data-tab');
        document.querySelectorAll('.drawer-tab-pane').forEach(p => p.classList.add('hidden'));
        const activePane = document.getElementById(tabId);
        if (activePane) activePane.classList.remove('hidden');

        // Update drawer title
        const titles = {
          'tab-designs': 'Auto-Diseños (18 Estilos con Vista Previa)',
          'tab-layouts': 'Layouts (8 Distribuciones Estructurales)',
          'tab-elements': 'Elementos & Stickers',
          'tab-text': 'Texto & Tipografía (12 Fuentes)',
          'tab-paste': 'Pegar Apunte (Maquetador Automático)',
          'tab-uploads': 'Subidas & Fotos',
          'tab-styles': 'Temas de Color & Cuadrícula',
          'tab-draw': 'Dibujar con Tinta',
          'tab-drive': 'Google Drive & Archivos'
        };
        drawerTitle.innerHTML = `<span class="material-symbols-outlined text-secondary text-lg">category</span> <span>${titles[tabId] || 'Panel'}</span>`;

        canvaDrawer.classList.remove('closed');
      });
    });

    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', () => canvaDrawer.classList.add('closed'));
    }

    if (toggleDrawerBtn) {
      toggleDrawerBtn.addEventListener('click', () => canvaDrawer.classList.toggle('closed'));
    }
  }

  function populateDrawerContent() {
    // 1. Auto-Designs List (WITH WIREFRAME MOCKUP PREVIEW)
    if (drawerDesignsList) {
      drawerDesignsList.innerHTML = '';
      AUTO_DESIGNS.forEach(d => {
        const item = document.createElement('div');
        item.className = `card-preview-container flex flex-col gap-1.5 ${currentAutoDesign === d.id ? 'active-layout' : ''}`;
        item.innerHTML = `
          <div class="mockup-canvas-box flex flex-col justify-between" style="background: ${d.mockupBg};">
            <div class="h-2.5 rounded-sm flex items-center justify-center font-bold text-[7px]" style="background: ${d.mockupHeader}; color: #1e293b;">
              ${d.title.split(' ')[0]}
            </div>
            <div class="grid grid-cols-2 gap-1 flex-1 my-0.5">
              <div class="rounded p-0.5 space-y-0.5" style="background: ${d.mockupBox1};">
                <div class="h-1 w-3/4 rounded" style="background: rgba(0,0,0,0.2);"></div>
                <div class="h-1 w-full rounded" style="background: rgba(0,0,0,0.1);"></div>
              </div>
              <div class="rounded p-0.5 space-y-0.5" style="background: ${d.mockupBox2};">
                <div class="h-1 w-1/2 rounded" style="background: rgba(0,0,0,0.2);"></div>
                <div class="h-1 w-full rounded" style="background: rgba(0,0,0,0.1);"></div>
              </div>
            </div>
            <div class="h-2 rounded flex items-center px-1" style="background: ${d.highlighterColor}50;">
              <span class="text-[6px] font-bold text-slate-800">${d.badge}</span>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-on-surface">${d.title}</span>
            <span class="text-[9px] text-blue-700 font-bold font-sans uppercase bg-blue-100 px-1.5 py-0.5 rounded-full">${d.badge}</span>
          </div>
          <p class="text-[10px] text-on-surface-variant line-clamp-2 leading-tight">${d.description}</p>
        `;
        item.addEventListener('click', () => {
          applyAutoDesign(d.id);
          populateDrawerContent();
          showToast(`Auto-Diseño aplicado: ${d.title}`);
        });
        drawerDesignsList.appendChild(item);
      });
    }

    // 2. Layouts List (WITH WIREFRAME STRUCTURAL DIAGRAMS)
    if (drawerLayoutsList) {
      drawerLayoutsList.innerHTML = '';
      LAYOUTS.forEach(lay => {
        const item = document.createElement('div');
        item.className = `card-preview-container flex flex-col gap-1.5 ${currentLayout === lay.id ? 'active-layout' : ''}`;
        item.innerHTML = `
          ${lay.diagramHtml}
          <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-on-surface">${lay.name}</span>
            <span class="text-[9px] text-emerald-700 font-bold font-sans uppercase bg-emerald-100 px-1.5 py-0.5 rounded-full">${lay.badge}</span>
          </div>
          <p class="text-[10px] text-on-surface-variant leading-tight">${lay.desc}</p>
        `;
        item.addEventListener('click', () => {
          applyLayoutOnly(lay.id);
          populateDrawerContent();
          showToast(`Layout aplicado: ${lay.name}`);
        });
        drawerLayoutsList.appendChild(item);
      });
    }

    // 3. Font Library List (LIVE TYPOGRAPHY PREVIEWS)
    if (drawerFontLibraryList) {
      drawerFontLibraryList.innerHTML = '';
      FONT_LIBRARY.forEach(f => {
        const btn = document.createElement('button');
        btn.className = `w-full p-2.5 rounded-xl border text-left transition-all hover:scale-101 flex flex-col gap-0.5 cursor-pointer ${currentFontFamily === f.family ? 'border-blue-500 bg-blue-50/80 ring-1 ring-blue-400' : 'border-outline-variant bg-surface-container hover:bg-surface-container-high'}`;
        btn.innerHTML = `
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold text-on-surface font-sans">${f.name}</span>
            <span class="text-[9px] text-on-surface-variant font-sans">${f.desc}</span>
          </div>
          <div class="text-base text-slate-900 font-bold leading-tight" style="font-family: ${f.family};">
            ${f.sample}
          </div>
        `;
        btn.addEventListener('click', () => {
          applyScopedFontFamily(f.family);
          populateDrawerContent();
        });
        drawerFontLibraryList.appendChild(btn);
      });
    }

    // 4. Paper Patterns
    if (drawerPatternsList) {
      drawerPatternsList.innerHTML = '';
      PAPER_PATTERNS.forEach(p => {
        const btn = document.createElement('button');
        btn.className = `p-2 rounded-xl border text-xs font-bold text-center transition-all ${currentPattern === p.id ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant bg-surface-container text-on-surface'}`;
        btn.innerText = p.name;
        btn.addEventListener('click', () => {
          setPaperPattern(p.id);
          populateDrawerContent();
        });
        drawerPatternsList.appendChild(btn);
      });
    }

    // 5. Themes List
    if (drawerThemesList) {
      drawerThemesList.innerHTML = '';
      COLOR_THEMES.forEach(t => {
        const btn = document.createElement('button');
        btn.className = `p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${currentTheme === t.id ? 'border-primary ring-1 ring-primary bg-surface-container-high' : 'border-outline-variant bg-surface-container text-on-surface'}`;
        btn.innerHTML = `<span class="w-3.5 h-3.5 rounded-full border border-black/20" style="background-color: ${t.swatch};"></span> <span class="truncate">${t.name}</span>`;
        btn.addEventListener('click', () => {
          setColorTheme(t.id);
          populateDrawerContent();
        });
        drawerThemesList.appendChild(btn);
      });
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // 8. ZOOM & AUTO-FIT CONTROLS
  // ══════════════════════════════════════════════════════════════════
  function applyZoom(zoomFactor) {
    currentZoom = zoomFactor;
    pagesContainer.style.transform = `scale(${currentZoom})`;
    if (topZoomSelector) {
      topZoomSelector.value = zoomFactor === 0.85 ? '0.85' : `${zoomFactor}`;
    }
  }

  function autoFitSheet() {
    if (!canvasPane || !pagesContainer) return;
    const paneWidth = canvasPane.clientWidth - 48;
    const paneHeight = canvasPane.clientHeight - 48;

    const sheetWidth = currentOrientation === 'horizontal' ? 1123 : 794;
    const sheetHeight = currentOrientation === 'horizontal' ? 794 : 1123;

    const scaleX = paneWidth / sheetWidth;
    const scaleY = paneHeight / sheetHeight;
    const fitScale = Math.min(scaleX, scaleY, 1.1);

    currentZoom = Math.max(0.4, Math.min(1.2, parseFloat(fitScale.toFixed(2))));
    pagesContainer.style.transform = `scale(${currentZoom})`;
    if (topZoomSelector) topZoomSelector.value = 'fit';
    showToast(`Lienzo ajustado a pantalla (${Math.round(currentZoom * 100)}%)`);
  }

  if (btnZoomIn) btnZoomIn.addEventListener('click', () => applyZoom(Math.min(1.5, currentZoom + 0.1)));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => applyZoom(Math.max(0.4, currentZoom - 0.1)));
  if (btnZoomFit) btnZoomFit.addEventListener('click', autoFitSheet);
  if (topZoomSelector) {
    topZoomSelector.addEventListener('change', (e) => {
      if (e.target.value === 'fit') autoFitSheet();
      else applyZoom(parseFloat(e.target.value));
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 8. ROCK-SOLID UNDO / REDO HISTORY ENGINE (CTRL+Z & CTRL+Y)
  // ══════════════════════════════════════════════════════════════════
  const MAX_HISTORY = 40;
  let undoStack = [];
  let redoStack = [];
  let isPerformingUndoRedo = false;

  function captureStateSnapshot() {
    return {
      html: pagesContainer.innerHTML,
      pageCount: pageCount,
      title: noteTitleInput ? noteTitleInput.value : '',
      orientation: currentOrientation,
      gridMode: currentGridMode,
      theme: currentTheme,
      pattern: currentPattern,
      boxStyle: currentBoxStyle,
      fontFamily: currentFontFamily,
      fontScope: currentFontScope,
      autoDesign: currentAutoDesign,
      layout: currentLayout
    };
  }

  function updateUndoRedoBtnStates() {
    if (btnUndo) btnUndo.disabled = (undoStack.length === 0);
    if (btnRedo) btnRedo.disabled = (redoStack.length === 0);
  }

  function recordHistoryState() {
    if (isPerformingUndoRedo) return;
    const snapshot = captureStateSnapshot();
    undoStack.push(snapshot);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = []; // Clear redo stack on user action
    updateUndoRedoBtnStates();
  }

  function restoreStateSnapshot(snapshot) {
    if (!snapshot) return;
    isPerformingUndoRedo = true;

    pagesContainer.innerHTML = snapshot.html;
    pageCount = snapshot.pageCount || document.querySelectorAll('.a4-page-sheet').length;
    if (noteTitleInput && snapshot.title) noteTitleInput.value = snapshot.title;
    
    currentOrientation = snapshot.orientation || 'vertical';
    currentGridMode = snapshot.gridMode || '06';
    currentTheme = snapshot.theme || 'pink';
    currentPattern = snapshot.pattern || 'grid';
    currentBoxStyle = snapshot.boxStyle || 'direct';
    currentFontFamily = snapshot.fontFamily || "'Patrick Hand', cursive";
    currentFontScope = snapshot.fontScope || 'element';
    currentAutoDesign = snapshot.autoDesign || 'airplaneslatte';
    currentLayout = snapshot.layout || 'literature';

    // Re-attach interactive drag, drop, delete, edit events to all restored canvas blocks
    document.querySelectorAll('.canvas-block').forEach(b => {
      attachBlockEvents(b);
    });

    // Re-attach literature file inputs
    document.querySelectorAll('.literature-image-slot').forEach(slot => {
      const fileIn = slot.querySelector('.lit-img-file-input');
      if (fileIn) {
        slot.addEventListener('click', (e) => {
          if (e.target.closest('.canvas-block-drag-handle') || e.target.closest('.canvas-block-del-btn') || e.target.closest('.canvas-block-resize-handle') || e.target.getAttribute('contenteditable')) return;
          fileIn.click();
        });
        fileIn.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (event) => {
            recordHistoryState();
            const prevArea = slot.querySelector('.lit-img-preview-area');
            if (prevArea) prevArea.innerHTML = `<img src="${event.target.result}" alt="Foto de estudio" class="w-auto max-h-36 object-contain mx-auto rounded-lg shadow-2xs" />`;
          };
          reader.readAsDataURL(file);
        });
      }
    });

    deselectElement();
    isPerformingUndoRedo = false;
    updateUndoRedoBtnStates();
    saveToLocalStorage();
  }

  function undo() {
    if (undoStack.length === 0) {
      showToast('No hay más acciones para deshacer');
      return;
    }
    const current = captureStateSnapshot();
    redoStack.push(current);
    const prev = undoStack.pop();
    restoreStateSnapshot(prev);
    showToast('↩️ Deshecho (Ctrl + Z)');
  }

  function redo() {
    if (redoStack.length === 0) {
      showToast('No hay más acciones para rehacer');
      return;
    }
    const current = captureStateSnapshot();
    undoStack.push(current);
    const next = redoStack.pop();
    restoreStateSnapshot(next);
    showToast('↪️ Rehecho (Ctrl + Y)');
  }

  if (btnUndo) btnUndo.addEventListener('click', undo);
  if (btnRedo) btnRedo.addEventListener('click', redo);

  // Global Keyboard Shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z)
  document.addEventListener('keydown', (e) => {
    const isCtrlOrCmd = e.ctrlKey || e.metaKey;
    if (!isCtrlOrCmd || e.altKey) return;

    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    const isStandardInput = (activeTag === 'input' || activeTag === 'textarea');

    if (e.key === 'z' || e.key === 'Z') {
      if (e.shiftKey) {
        // Ctrl + Shift + Z = Redo
        e.preventDefault();
        redo();
      } else {
        // Ctrl + Z = Undo
        if (!isStandardInput) {
          e.preventDefault();
          undo();
        }
      }
    } else if (e.key === 'y' || e.key === 'Y') {
      // Ctrl + Y = Redo
      if (!isStandardInput) {
        e.preventDefault();
        redo();
      }
    }
  });

  // ══════════════════════════════════════════════════════════════════
  // 9. MULTI-PAGE MANAGEMENT & ORIENTATION
  // ══════════════════════════════════════════════════════════════════
  function createPageSheet(pageNum) {
    const page = document.createElement('div');
    page.className = `a4-page-sheet canvas-${currentOrientation} theme-${currentTheme} pattern-${currentPattern} style-${currentBoxStyle === 'direct' ? 'direct-grid' : 'card-boxes'} bg-surface-bright relative font-aesthetic select-text`;
    page.setAttribute('data-page', pageNum);
    page.style.fontFamily = currentFontFamily;
    page.innerHTML = `
      <div class="page-print-guide"></div>
      <div class="canvas-elements-subarea relative z-10"></div>
    `;
    return page;
  }

  function addNewPage() {
    recordHistoryState();
    pageCount++;
    const newPage = createPageSheet(pageCount);
    pagesContainer.appendChild(newPage);
    if (btnAddPageBottom) btnAddPageBottom.querySelector('span:last-child').textContent = `+ Añadir Página ${pageCount + 1} (A4)`;
    showToast(`Página ${pageCount} A4 añadida`);
    saveToLocalStorage();
  }

  // Automatic Garbage Collection of Empty Pages (Word / Google Docs Flow)
  function pruneEmptyPages() {
    const allSheets = Array.from(pagesContainer.querySelectorAll('.a4-page-sheet'));
    if (allSheets.length <= 1) return;

    let removedAny = false;
    for (let i = allSheets.length - 1; i >= 1; i--) {
      const sheet = allSheets[i];
      const blocksInSheet = sheet.querySelectorAll('.canvas-block');
      
      if (blocksInSheet.length === 0) {
        sheet.remove();
        removedAny = true;
      } else {
        break; // Keep preceding pages
      }
    }

    const remaining = Array.from(pagesContainer.querySelectorAll('.a4-page-sheet'));
    pageCount = remaining.length;
    remaining.forEach((s, idx) => {
      s.setAttribute('data-page', idx + 1);
    });
    if (btnAddPageBottom) {
      btnAddPageBottom.querySelector('span:last-child').textContent = `+ Añadir Página ${pageCount + 1} (A4)`;
    }
    if (removedAny) {
      saveToLocalStorage();
    }
  }

  if (topAddPageBtn) topAddPageBtn.addEventListener('click', addNewPage);
  if (btnAddPageBottom) btnAddPageBottom.addEventListener('click', addNewPage);

  function setCanvasOrientation(orient) {
    currentOrientation = orient;
    document.querySelectorAll('.a4-page-sheet').forEach(p => {
      p.classList.remove('canvas-vertical', 'canvas-horizontal');
      p.classList.add(`canvas-${orient}`);
    });

    if (btnLayoutVertical && btnLayoutHorizontal) {
      if (orient === 'vertical') {
        btnLayoutVertical.className = 'px-2 py-0.5 rounded-lg bg-primary text-on-primary shadow-xs flex items-center gap-0.5';
        btnLayoutHorizontal.className = 'px-2 py-0.5 rounded-lg text-on-surface-variant hover:text-on-surface flex items-center gap-0.5';
      } else {
        btnLayoutHorizontal.className = 'px-2 py-0.5 rounded-lg bg-primary text-on-primary shadow-xs flex items-center gap-0.5';
        btnLayoutVertical.className = 'px-2 py-0.5 rounded-lg text-on-surface-variant hover:text-on-surface flex items-center gap-0.5';
      }
    }

    autoFitSheet();
    saveToLocalStorage();
  }

  if (btnLayoutVertical) btnLayoutVertical.addEventListener('click', () => setCanvasOrientation('vertical'));
  if (btnLayoutHorizontal) btnLayoutHorizontal.addEventListener('click', () => setCanvasOrientation('horizontal'));

  // ══════════════════════════════════════════════════════════════════
  // 10. GRID SIZE & THEME MODIFIERS
  // ══════════════════════════════════════════════════════════════════
  function applyGridMode(mode) {
    currentGridMode = mode;
    document.body.classList.remove('grid-mode-05', 'grid-mode-06', 'grid-mode-07');
    document.body.classList.add(`grid-mode-${mode}`);
    if (topGridSizeSelector) topGridSizeSelector.value = mode;

    document.querySelectorAll('.grid-mode-btn').forEach(b => {
      if (b.getAttribute('data-grid') === mode) {
        b.className = 'grid-mode-btn py-1.5 px-1 rounded-xl border-2 font-bold text-xs text-center transition-all active border-primary bg-primary/10 text-primary';
      } else {
        b.className = 'grid-mode-btn py-1.5 px-1 rounded-xl border-2 font-bold text-xs text-center transition-all border-outline-variant bg-surface-container text-on-surface';
      }
    });

    showToast(`Cuadrícula ajustada a ${mode === '05' ? '0.5 cm' : mode === '06' ? '0.6 cm' : '0.7 cm'}`);
    saveToLocalStorage();
  }

  if (topGridSizeSelector) topGridSizeSelector.addEventListener('change', (e) => applyGridMode(e.target.value));
  document.querySelectorAll('.grid-mode-btn').forEach(b => {
    b.addEventListener('click', () => applyGridMode(b.getAttribute('data-grid')));
  });

  function setColorTheme(theme) {
    currentTheme = theme;
    document.querySelectorAll('.a4-page-sheet').forEach(p => {
      p.className = p.className.replace(/theme-[a-z]+/g, `theme-${theme}`);
    });
    saveToLocalStorage();
  }

  function setPaperPattern(pattern) {
    currentPattern = pattern;
    document.querySelectorAll('.a4-page-sheet').forEach(p => {
      p.className = p.className.replace(/pattern-[a-z-]+/g, `pattern-${pattern}`);
    });
    saveToLocalStorage();
  }

  function setBoxStyle(style) {
    currentBoxStyle = style;
    document.querySelectorAll('.a4-page-sheet').forEach(p => {
      p.classList.remove('style-direct-grid', 'style-card-boxes');
      p.classList.add(style === 'direct' ? 'style-direct-grid' : 'style-card-boxes');
    });
    saveToLocalStorage();
  }

  // ══════════════════════════════════════════════════════════════════
  // 12. CANVA CONTEXTUAL PROPERTY TOOLBAR & ELEMENT SELECTION
  // ══════════════════════════════════════════════════════════════════
  function selectElement(el) {
    if (selectedElement) selectedElement.classList.remove('selected');
    selectedElement = el;
    if (selectedElement) {
      selectedElement.classList.add('selected');
      const size = parseFloat(window.getComputedStyle(selectedElement).fontSize) || 16;
      if (ctxFontSizeDisplay) ctxFontSizeDisplay.textContent = `${Math.round(size)}px`;

      // Sync opacity slider with selected element/image
      const op = parseFloat(selectedElement.style.opacity);
      const opPct = isNaN(op) ? 100 : Math.round(op * 100);
      if (ctxOpacitySlider) ctxOpacitySlider.value = opPct;
      if (ctxOpacityValue) ctxOpacityValue.textContent = `${opPct}%`;
    }
  }

  function deselectElement() {
    if (selectedElement) selectedElement.classList.remove('selected');
    selectedElement = null;
  }

  // Opacity Slider Listener
  if (ctxOpacitySlider) {
    ctxOpacitySlider.addEventListener('input', (e) => {
      if (!selectedElement) return;
      const val = parseInt(e.target.value);
      selectedElement.style.opacity = (val / 100).toString();
      if (ctxOpacityValue) ctxOpacityValue.textContent = `${val}%`;
    });

    ctxOpacitySlider.addEventListener('change', () => {
      recordHistoryState();
      saveToLocalStorage();
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.canvas-block') && !e.target.closest('#canvaContextToolbar') && !e.target.closest('#canvaDrawer') && !e.target.closest('.canva-dock-btn') && !e.target.closest('#floatingTextToolbar')) {
      deselectElement();
    }
  });

  // Font Size Buttons (+ / -)
  if (ctxFontDown) {
    ctxFontDown.addEventListener('click', () => {
      if (!selectedElement) return;
      adjustBlockFontSize(selectedElement, -1.5);
    });
  }

  if (ctxFontUp) {
    ctxFontUp.addEventListener('click', () => {
      if (!selectedElement) return;
      adjustBlockFontSize(selectedElement, +1.5);
    });
  }

  function adjustBlockFontSize(block, delta) {
    const currentSize = parseFloat(window.getComputedStyle(block).fontSize) || 16;
    const newSize = Math.max(10, Math.min(48, currentSize + delta));
    block.style.fontSize = `${newSize}px`;
    block.querySelectorAll('p, li, td, th, h1, h2, h3, h4, span').forEach(el => {
      const elSize = parseFloat(window.getComputedStyle(el).fontSize) || currentSize;
      el.style.fontSize = `${Math.max(10, Math.min(52, elSize + delta))}px`;
    });
    if (ctxFontSizeDisplay) ctxFontSizeDisplay.textContent = `${Math.round(newSize)}px`;
    saveToLocalStorage();
  }

  // Color Swatches
  document.querySelectorAll('.ctx-color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!selectedElement) return;
      const color = btn.getAttribute('data-color');
      selectedElement.style.color = color;
      selectedElement.querySelectorAll('p, li, td, th, h1, h2, h3, h4, span').forEach(el => el.style.color = color);
      saveToLocalStorage();
    });
  });

  // Box Style Switch
  if (ctxBoxStyle) {
    ctxBoxStyle.addEventListener('change', (e) => {
      setBoxStyle(e.target.value);
    });
  }

  // Layering
  if (ctxBringForwardBtn) {
    ctxBringForwardBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      selectedElement.style.zIndex = `${++maxZIndex}`;
      showToast('Traído al frente');
    });
  }

  if (ctxSendBackwardBtn) {
    ctxSendBackwardBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      selectedElement.style.zIndex = '1';
      showToast('Enviado al fondo');
    });
  }

  // Duplicate Block
  if (ctxDuplicateBtn) {
    ctxDuplicateBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      recordHistoryState();
      const clone = selectedElement.cloneNode(true);
      clone.classList.remove('selected');
      const left = parseFloat(selectedElement.style.left) || 20;
      const top = parseFloat(selectedElement.style.top) || 20;
      clone.style.left = `${left + 25}px`;
      clone.style.top = `${top + 25}px`;
      clone.style.zIndex = `${++maxZIndex}`;
      selectedElement.parentElement.appendChild(clone);
      attachBlockEvents(clone);
      selectElement(clone);
      showToast('Elemento duplicado');
      saveToLocalStorage();
    });
  }

  // Delete Block
  if (ctxDeleteBtn) {
    ctxDeleteBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      deleteBlock(selectedElement);
    });
  }

  function deleteBlock(block) {
    recordHistoryState();
    block.style.transition = 'transform 0.15s ease, opacity 0.15s ease';
    block.style.transform = 'scale(0.85)';
    block.style.opacity = '0';
    setTimeout(() => {
      block.remove();
      deselectElement();
      pruneEmptyPages();
      saveToLocalStorage();
      showToast('Elemento eliminado');
    }, 150);
  }

  // ══════════════════════════════════════════════════════════════════
  // 12. DIRECT DRAG & RESIZE ENGINE (PRECISION ZOOM & AUTO-PAGE WORD FLOW)
  // ══════════════════════════════════════════════════════════════════
  const handleMove = (e) => {
    const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
    const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
    if (clientX === undefined || clientY === undefined) return;

    if (activeDragBlock && !isResizingBlock && dragOriginSheet) {
      const dist = Math.hypot(clientX - initialPointerX, clientY - initialPointerY);
      
      if (dist > 3 || isDraggingBlock) {
        if (!isDraggingBlock) {
          isDraggingBlock = true;
          activeDragBlock.classList.add('is-dragging');
          // Detach from nested flex/grid container directly into the page sheet
          if (activeDragBlock.parentElement !== dragOriginSheet) {
            dragOriginSheet.appendChild(activeDragBlock);
            activeDragBlock.style.position = 'absolute';
            activeDragBlock.style.width = `${dragBlockWidth}px`;
            activeDragBlock.style.minWidth = '0';
            activeDragBlock.style.maxWidth = 'none';
            activeDragBlock.style.margin = '0';
          }
          activeDragBlock.style.zIndex = '99999';
          activeDragBlock.style.boxShadow = '0 14px 32px rgba(0,0,0,0.22), 0 0 0 2px rgba(59, 130, 246, 0.5)';
          activeDragBlock.style.opacity = '0.96';
          document.body.style.cursor = 'grabbing';
        }

        if (e.cancelable) e.preventDefault();

        // 1. AUTO-PAGE CREATION (ONLY WHEN TRULY DRAGGING BELOW LAST SHEET)
        const allSheets = Array.from(pagesContainer.querySelectorAll('.a4-page-sheet'));
        const lastSheet = allSheets[allSheets.length - 1];
        if (lastSheet) {
          const lastSheetRect = lastSheet.getBoundingClientRect();
          if (clientY > lastSheetRect.bottom + 20) {
            pageCount++;
            const newPage = createPageSheet(pageCount);
            pagesContainer.appendChild(newPage);
            if (btnAddPageBottom) btnAddPageBottom.querySelector('span:last-child').textContent = `+ Añadir Página ${pageCount + 1} (A4)`;
            showToast(`📄 Página ${pageCount} añadida (arrastra aquí el elemento)`);
            saveToLocalStorage();
          }
        }

        // 2. LIVE INTER-PAGE TRANSIT
        // Detect which sheet is currently under pointer during drag
        activeDragBlock.style.pointerEvents = 'none';
        const underEl = document.elementFromPoint(clientX, clientY);
        activeDragBlock.style.pointerEvents = 'auto';
        const hoverSheet = underEl?.closest('.a4-page-sheet');

        if (hoverSheet && hoverSheet !== dragOriginSheet) {
          dragOriginSheet = hoverSheet;
          hoverSheet.appendChild(activeDragBlock);
        }

        // 3. Compute position relative to current active sheet
        const sheetRect = dragOriginSheet.getBoundingClientRect();
        let newLeft = ((clientX - grabOffsetX) - sheetRect.left) / currentZoom;
        let newTop = ((clientY - grabOffsetY) - sheetRect.top) / currentZoom;

        const sheetW = dragOriginSheet.clientWidth || 794;
        const sheetH = dragOriginSheet.clientHeight || 1123;

        const minLeft = 5;
        const maxLeft = Math.max(5, sheetW - Math.min(dragBlockWidth, 80));
        const minTop = 5;
        const maxTop = Math.max(5, sheetH - 30);

        newLeft = Math.max(minLeft, Math.min(maxLeft, newLeft));
        newTop = Math.max(minTop, Math.min(maxTop, newTop));

        activeDragBlock.style.left = `${newLeft}px`;
        activeDragBlock.style.top = `${newTop}px`;
      }
    } else if (isResizingBlock && activeDragBlock) {
      if (e.cancelable) e.preventDefault();
      const currentSheet = activeDragBlock.closest('.a4-page-sheet') || document.querySelector('.a4-page-sheet');
      const deltaX = (clientX - initialPointerX) / currentZoom;
      const deltaY = (clientY - initialPointerY) / currentZoom;

      const maxAvailableW = currentSheet.clientWidth - (parseFloat(activeDragBlock.style.left) || 0);
      const maxAvailableH = currentSheet.clientHeight - (parseFloat(activeDragBlock.style.top) || 0);

      const newWidth = Math.max(80, Math.min(maxAvailableW, blockStartWidth + deltaX));
      const newHeight = Math.max(30, Math.min(maxAvailableH, blockStartHeight + deltaY));

      activeDragBlock.style.width = `${newWidth}px`;
      activeDragBlock.style.minWidth = `${newWidth}px`;
      activeDragBlock.style.maxWidth = 'none';
      activeDragBlock.style.height = `${newHeight}px`;
      activeDragBlock.style.minHeight = `${newHeight}px`;
      activeDragBlock.style.flex = 'none';

      const img = activeDragBlock.querySelector('img');
      if (img) img.style.maxHeight = `${Math.max(40, newHeight - 40)}px`;
    }
  };

  document.addEventListener('mousemove', handleMove);
  document.addEventListener('touchmove', handleMove, { passive: false });

  const handleEnd = (e) => {
    if (isDraggingBlock && activeDragBlock) {
      isDraggingBlock = false;
      activeDragBlock.classList.remove('is-dragging');

      const clientX = e ? (e.clientX ?? (e.changedTouches && e.changedTouches[0]?.clientX)) : null;
      const clientY = e ? (e.clientY ?? (e.changedTouches && e.changedTouches[0]?.clientY)) : null;

      // Transfer across pages on drop
      if (clientX !== null && clientY !== null && dragOriginSheet) {
        activeDragBlock.style.pointerEvents = 'none';
        const dropEl = document.elementFromPoint(clientX, clientY);
        activeDragBlock.style.pointerEvents = 'auto';

        const targetPage = dropEl?.closest('.a4-page-sheet');
        if (targetPage && targetPage !== dragOriginSheet) {
          const targetSheetRect = targetPage.getBoundingClientRect();
          let dropLeft = ((clientX - grabOffsetX) - targetSheetRect.left) / currentZoom;
          let dropTop = ((clientY - grabOffsetY) - targetSheetRect.top) / currentZoom;

          const tW = targetPage.clientWidth || 794;
          const tH = targetPage.clientHeight || 1123;
          dropLeft = Math.max(5, Math.min(tW - 80, dropLeft));
          dropTop = Math.max(5, Math.min(tH - 40, dropTop));

          targetPage.appendChild(activeDragBlock);
          activeDragBlock.style.left = `${dropLeft}px`;
          activeDragBlock.style.top = `${dropTop}px`;
          showToast(`Elemento transferido a Página ${targetPage.getAttribute('data-page') || ''}`);
        }
      }

      activeDragBlock.style.boxShadow = '';
      activeDragBlock.style.opacity = '1';
      activeDragBlock.style.zIndex = `${++maxZIndex}`;
      activeDragBlock = null;
      dragOriginSheet = null;
      dragOriginSubarea = null;
      document.body.style.cursor = '';

      // Prune empty sheets if any page became empty after moving elements
      pruneEmptyPages();
      saveToLocalStorage();
    } else if (isResizingBlock) {
      isResizingBlock = false;
      if (activeDragBlock) {
        activeDragBlock.style.zIndex = `${++maxZIndex}`;
      }
      activeDragBlock = null;
      dragOriginSheet = null;
      dragOriginSubarea = null;
      document.body.style.cursor = '';
      saveToLocalStorage();
    } else if (activeDragBlock) {
      activeDragBlock.classList.remove('is-dragging');
      activeDragBlock = null;
      dragOriginSheet = null;
      dragOriginSubarea = null;
    }
  };

  document.addEventListener('mouseup', handleEnd);
  document.addEventListener('touchend', handleEnd);

  function attachBlockEvents(block) {
    block.classList.add('canvas-block');

    // Add Move Grip Bar
    let dragBar = block.querySelector('.block-drag-bar');
    if (!dragBar) {
      dragBar = document.createElement('div');
      dragBar.className = 'block-drag-bar';
      dragBar.innerHTML = `<span class="material-symbols-outlined text-xs">drag_indicator</span> Mover`;
      block.appendChild(dragBar);
    }

    const onDragBarDown = (e) => {
      e.stopPropagation();
      recordHistoryState();
      selectElement(block);

      const currentSheet = block.closest('.a4-page-sheet') || document.querySelector('.a4-page-sheet');
      const sheetRect = currentSheet.getBoundingClientRect();
      const blockRect = block.getBoundingClientRect();

      const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
      const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);

      dragOriginSheet = currentSheet;
      dragBlockWidth = blockRect.width / currentZoom;
      dragBlockHeight = blockRect.height / currentZoom;

      grabOffsetX = clientX - blockRect.left;
      grabOffsetY = clientY - blockRect.top;

      initialPointerX = clientX;
      initialPointerY = clientY;
      activeDragBlock = block;
    };

    dragBar.addEventListener('mousedown', onDragBarDown);
    dragBar.addEventListener('touchstart', onDragBarDown, { passive: true });

    if (!block.querySelector('.block-resize-handle')) {
      const resizeHandle = document.createElement('div');
      resizeHandle.className = 'block-resize-handle';
      resizeHandle.title = 'Arrastra esta esquina para redimensionar';
      
      const onResizeDown = (e) => {
        e.stopPropagation();
        e.preventDefault();
        recordHistoryState();
        startResizingBlock(block, e);
      };
      resizeHandle.addEventListener('mousedown', onResizeDown);
      resizeHandle.addEventListener('touchstart', onResizeDown, { passive: false });
      block.appendChild(resizeHandle);
    }

    if (!block.querySelector('.block-delete-btn')) {
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'block-delete-btn';
      deleteBtn.innerHTML = '✕';
      deleteBtn.title = 'Eliminar';
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBlock(block);
      });
      block.appendChild(deleteBtn);
    }

    // Direct block click for selection
    block.addEventListener('click', (e) => {
      selectElement(block);
    });
  }

  function startResizingBlock(block, e) {
    isResizingBlock = true;
    activeDragBlock = block;
    const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
    const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
    initialPointerX = clientX;
    initialPointerY = clientY;
    blockStartWidth = block.offsetWidth;
    blockStartHeight = block.offsetHeight;
    document.body.style.cursor = 'se-resize';
  }

  // Inter-Page Shift Buttons (Move to Next / Prev Page)
  const ctxMoveToNextPageBtn = document.getElementById('ctxMoveToNextPageBtn');
  const ctxMoveToPrevPageBtn = document.getElementById('ctxMoveToPrevPageBtn');

  if (ctxMoveToNextPageBtn) {
    ctxMoveToNextPageBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      const currentPage = selectedElement.closest('.a4-page-sheet');
      const allPages = Array.from(document.querySelectorAll('.a4-page-sheet'));
      const currentIndex = allPages.indexOf(currentPage);
      
      let targetPage = allPages[currentIndex + 1];
      if (!targetPage) {
        addNewPage();
        const updatedPages = Array.from(document.querySelectorAll('.a4-page-sheet'));
        targetPage = updatedPages[updatedPages.length - 1];
      }
      
      const targetSubarea = targetPage.querySelector('.canvas-elements-subarea');
      targetSubarea.appendChild(selectedElement);
      selectElement(selectedElement);
      showToast(`Elemento movido a Página ${targetPage.getAttribute('data-page') || (currentIndex + 2)}`);
      saveToLocalStorage();
    });
  }

  if (ctxMoveToPrevPageBtn) {
    ctxMoveToPrevPageBtn.addEventListener('click', () => {
      if (!selectedElement) return;
      const currentPage = selectedElement.closest('.a4-page-sheet');
      const allPages = Array.from(document.querySelectorAll('.a4-page-sheet'));
      const currentIndex = allPages.indexOf(currentPage);
      
      if (currentIndex > 0) {
        const targetPage = allPages[currentIndex - 1];
        const targetSubarea = targetPage.querySelector('.canvas-elements-subarea');
        targetSubarea.appendChild(selectedElement);
        selectElement(selectedElement);
        showToast(`Elemento movido a Página ${targetPage.getAttribute('data-page') || currentIndex}`);
        saveToLocalStorage();
      } else {
        showToast('Ya estás en la primera página');
      }
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 13. ADD ELEMENTS FROM DRAWER TILES (NO EMOJIS, CLEAN SVGs)
  // ══════════════════════════════════════════════════════════════════
  function getCurrentPageSubarea() {
    const pages = document.querySelectorAll('.a4-page-sheet');
    const lastPage = pages[pages.length - 1] || noteCanvas;
    return lastPage.querySelector('.canvas-elements-subarea');
  }

  document.querySelectorAll('.add-element-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const subarea = getCurrentPageSubarea();
      if (!subarea) return;

      const newEl = document.createElement('div');
      newEl.className = 'canvas-block my-2';

      switch (type) {
        case 'sticky-yellow':
          newEl.className = 'canvas-block sticky-note p-3 bg-amber-100/95 border-b-2 border-amber-300 rounded-xl shadow-xs text-amber-950 max-w-xs';
          newEl.innerHTML = `
            <div class="flex items-center justify-between text-xs font-bold text-amber-900 mb-1">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">push_pin</span> NOTA CLAVE</span>
              <span class="material-symbols-outlined text-xs">grade</span>
            </div>
            <p class="font-patrick text-base leading-snug outline-none" contenteditable="true">
              Escribe aquí un punto clave o dato importante para tu examen...
            </p>
          `;
          break;

        case 'sticky-pink':
          newEl.className = 'canvas-block sticky-note p-3 bg-rose-100/95 border-b-2 border-rose-300 rounded-xl shadow-xs text-rose-950 max-w-xs';
          newEl.innerHTML = `
            <div class="flex items-center justify-between text-xs font-bold text-rose-900 mb-1">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">bookmark</span> RECORDATORIO</span>
              <span class="material-symbols-outlined text-xs">priority_high</span>
            </div>
            <p class="font-patrick text-base leading-snug outline-none" contenteditable="true">
              Concepto esencial o fórmula que no debes olvidar...
            </p>
          `;
          break;

        case 'sticky-green':
          newEl.className = 'canvas-block sticky-note p-3 bg-emerald-100/95 border-b-2 border-emerald-300 rounded-xl shadow-xs text-emerald-950 max-w-xs';
          newEl.innerHTML = `
            <div class="flex items-center justify-between text-xs font-bold text-emerald-900 mb-1">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">check_circle</span> RESUMEN</span>
              <span class="material-symbols-outlined text-xs">done_all</span>
            </div>
            <p class="font-patrick text-base leading-snug outline-none" contenteditable="true">
              Idea principal o conclusión del tema...
            </p>
          `;
          break;

        case 'box-definition':
          newEl.className = 'canvas-block p-3.5 bg-surface-bright border-2 border-primary/50 rounded-2xl shadow-xs';
          newEl.innerHTML = `
            <div class="text-xs font-bold text-primary uppercase font-sans mb-1 flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">menu_book</span> Definición Clave
            </div>
            <p class="font-patrick text-lg leading-relaxed outline-none" contenteditable="true">
              Concepto fundamental desarrollado con detalle y precisión académica...
            </p>
          `;
          break;

        case 'box-dashed':
          newEl.className = 'canvas-block p-3.5 bg-amber-50/70 border-2 border-dashed border-amber-700/50 rounded-xl shadow-xs';
          newEl.innerHTML = `
            <div class="text-xs font-bold text-amber-900 uppercase font-sans mb-1 flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">content_cut</span> Recuadro Destacado
            </div>
            <p class="font-patrick text-base leading-relaxed outline-none" contenteditable="true">
              Información complementaria o ejemplo ilustrativo...
            </p>
          `;
          break;

        case 'table-matrix':
          newEl.className = 'canvas-block p-3 bg-surface-bright border border-outline-variant/60 rounded-xl shadow-xs overflow-x-auto';
          newEl.innerHTML = `
            <div class="flex items-center justify-between mb-1 text-xs font-bold text-primary font-sans">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">table_chart</span> Tabla de Contenidos</span>
            </div>
            <table class="w-full border-collapse text-left custom-study-table text-xs">
              <thead>
                <tr class="bg-surface-container font-bold">
                  <th class="p-1.5 border border-outline-variant/60">Tema</th>
                  <th class="p-1.5 border border-outline-variant/60">Detalle</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="p-1.5 border border-outline-variant/40 font-bold" contenteditable="true">Punto 1</td>
                  <td class="p-1.5 border border-outline-variant/40" contenteditable="true">Descripción clara...</td>
                </tr>
              </tbody>
            </table>
          `;
          break;

        case 'title-bubble-3d':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-bubble-3d-box">
              <span class="title-bubble-3d-text outline-none" contenteditable="true">TÍTULO BONITO</span>
            </div>
          `;
          break;

        case 'title-confetti':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-confetti-box">
              <div class="title-confetti-dots-bg"><span></span><span></span><span></span><span></span></div>
              <span class="title-confetti-text outline-none" contenteditable="true">Modelos Económicos</span>
            </div>
          `;
          break;

        case 'title-circles':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-circles-box">
              <span class="title-circle-pill outline-none" contenteditable="true">B</span>
              <span class="title-circle-pill outline-none" contenteditable="true">O</span>
              <span class="title-circle-pill outline-none" contenteditable="true">N</span>
              <span class="title-circle-pill outline-none" contenteditable="true">I</span>
              <span class="title-circle-pill outline-none" contenteditable="true">T</span>
              <span class="title-circle-pill outline-none" contenteditable="true">O</span>
            </div>
          `;
          break;

        case 'title-bubble-collage':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-bubble-collage-box">
              <div class="title-bubble-bg-circles"><span></span><span></span><span></span><span></span></div>
              <span class="title-bubble-collage-text outline-none" contenteditable="true">Derecho Laboral</span>
            </div>
          `;
          break;

        case 'title-terracotta':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-terracotta-box">
              <div class="title-terracotta-stars">✦ ✧ ⋆ ✦ ✧</div>
              <span class="title-terracotta-text outline-none" contenteditable="true">Proceso Administrativo</span>
            </div>
          `;
          break;

        case 'title-retro-badge':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-retro-badge-box">
              <div class="title-retro-badge-pill">
                <span class="title-retro-badge-text outline-none" contenteditable="true">Contabilidad Intermedia</span>
              </div>
              <div class="title-retro-palette-bar">
                <span style="background:#78350f"></span>
                <span style="background:#b45309"></span>
                <span style="background:#d97706"></span>
                <span style="background:#fde68a"></span>
              </div>
            </div>
          `;
          break;

        case 'title-stripes':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-stripes-box">
              <div class="title-stripes-bg">
                <span style="background:#bfdbfe"></span>
                <span style="background:#fed7aa"></span>
                <span style="background:#bbf7d0"></span>
              </div>
              <span class="title-stripes-text outline-none" contenteditable="true">Felicidad & Empatía</span>
            </div>
          `;
          break;

        case 'title-tag':
          newEl.className = 'canvas-block my-1 text-center select-text';
          newEl.innerHTML = `
            <div class="title-tag-box">
              <div class="title-tag-container">
                <span class="title-tag-hole"></span>
                <span class="title-tag-text outline-none" contenteditable="true">RESPETO</span>
              </div>
            </div>
          `;
          break;

        case 'pill-badge':
          newEl.className = 'canvas-block inline-block my-1';
          newEl.innerHTML = `
            <span class="gn-pill gn-pill-peach flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">star</span> <span contenteditable="true">TÍTULO DESTACADO</span>
            </span>
          `;
          break;

        case 'slot-author':
          newEl = getLiteratureImageSlot('Busto / Foto del Autor', 'account_box', 'Autor de la Obra');
          break;

        case 'slot-cover':
          newEl = getLiteratureImageSlot('Portada de la Obra', 'auto_stories', 'Portada del Libro');
          break;

        default:
          newEl = document.createElement('div');
          newEl.className = 'canvas-block p-3 bg-surface-bright border border-outline-variant/60 rounded-xl shadow-xs';
          newEl.innerHTML = `<p contenteditable="true" class="font-patrick text-base outline-none">Escribe tu apunte aquí...</p>`;
      }

      if (newEl) {
        recordHistoryState();
        attachBlockEvents(newEl);
        subarea.appendChild(newEl);
        selectElement(newEl);
        showToast('Elemento añadido al apunte');
        saveToLocalStorage();
      }
    });
  });

  // ══════════════════════════════════════════════════════════════════
  // 14. SIDEBAR IMAGE UPLOAD & DUAL LITERATURE IMAGE SLOTS
  // ══════════════════════════════════════════════════════════════════
  const uploadedImagesGallery = document.getElementById('uploadedImagesGallery');
  const uploadedCountBadge = document.getElementById('uploadedCountBadge');
  let userUploadedAssets = [];

  function renderUploadedGallery() {
    if (!uploadedImagesGallery) return;
    if (userUploadedAssets.length === 0) {
      uploadedImagesGallery.innerHTML = `
        <div class="col-span-2 py-4 text-center text-on-surface-variant text-[11px]">
          No has subido fotos aún. Sube una desde tu PC arriba.
        </div>
      `;
      if (uploadedCountBadge) uploadedCountBadge.textContent = '0 fotos';
      return;
    }

    if (uploadedCountBadge) uploadedCountBadge.textContent = `${userUploadedAssets.length} foto${userUploadedAssets.length > 1 ? 's' : ''}`;
    uploadedImagesGallery.innerHTML = '';

    userUploadedAssets.forEach((asset, idx) => {
      const imgSrc = typeof asset === 'string' ? asset : asset.src;
      const isSticker = (typeof asset === 'object' && asset.isSticker);

      const card = document.createElement('div');
      card.className = 'group relative bg-surface-container rounded-xl p-1.5 border border-outline-variant hover:border-primary transition-all flex flex-col items-center justify-between shadow-2xs';
      card.innerHTML = `
        <div class="w-full h-16 rounded-lg bg-black/5 flex items-center justify-center p-1 overflow-hidden">
          <img src="${imgSrc}" class="max-h-full max-w-full object-contain" alt="Asset ${idx + 1}" />
        </div>
        <div class="w-full grid grid-cols-2 gap-1 mt-1.5 pt-1 border-t border-outline-variant/40">
          <button class="ins-sticker-btn bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold text-[8px] py-1 px-0.5 rounded text-center" title="Insertar como sticker PNG sin marco">
            ✨ PNG
          </button>
          <button class="ins-frame-btn bg-surface-container-high hover:bg-primary/20 text-on-surface font-bold text-[8px] py-1 px-0.5 rounded text-center" title="Insertar con marco polaroid blanco">
            🔲 Marco
          </button>
        </div>
      `;

      const stickerBtn = card.querySelector('.ins-sticker-btn');
      const frameBtn = card.querySelector('.ins-frame-btn');

      stickerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        insertPngStickerOntoCanvas(imgSrc);
      });

      frameBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        insertImageCardOntoCanvas(imgSrc);
      });

      uploadedImagesGallery.appendChild(card);
    });
  }

  // 1. Transparent PNG Sticker Insertion (NO WHITE FRAME, NO BACKGROUND)
  function insertPngStickerOntoCanvas(dataUrl) {
    const firstSheet = document.querySelector('.a4-page-sheet') || pagesContainer.firstElementChild;
    if (!firstSheet) return;

    recordHistoryState();
    const stickerBlock = document.createElement('div');
    stickerBlock.className = 'canvas-block png-sticker-element select-none my-1';
    stickerBlock.style.position = 'absolute';
    stickerBlock.style.left = '80px';
    stickerBlock.style.top = '130px';
    stickerBlock.style.width = '190px';
    stickerBlock.style.zIndex = `${++maxZIndex}`;
    stickerBlock.innerHTML = `
      <img src="${dataUrl}" alt="Sticker PNG Transparente" class="w-full h-auto object-contain mx-auto pointer-events-none select-none" />
    `;

    firstSheet.appendChild(stickerBlock);
    attachBlockEvents(stickerBlock);
    selectElement(stickerBlock);
    showToast('✨ Sticker PNG transparente insertado (sin marco)');
    saveToLocalStorage();
  }

  // 2. Framed Polaroid / Study Card Insertion
  function insertImageCardOntoCanvas(dataUrl) {
    const firstSheet = document.querySelector('.a4-page-sheet') || pagesContainer.firstElementChild;
    if (!firstSheet) return;

    recordHistoryState();
    const imgBlock = document.createElement('div');
    imgBlock.className = 'canvas-block p-2 bg-white/95 border border-outline-variant/80 rounded-2xl shadow-xl select-none my-1';
    imgBlock.style.position = 'absolute';
    imgBlock.style.left = '60px';
    imgBlock.style.top = '140px';
    imgBlock.style.width = '240px';
    imgBlock.style.zIndex = `${++maxZIndex}`;
    imgBlock.innerHTML = `
      <div class="relative group overflow-hidden rounded-xl bg-slate-50 flex items-center justify-center">
        <img src="${dataUrl}" alt="Imagen de estudio" class="w-full max-h-52 object-contain mx-auto rounded-lg shadow-2xs" />
      </div>
      <p contenteditable="true" class="text-center font-patrick text-sm font-bold text-slate-800 mt-1 outline-none">
        Descripción de la foto...
      </p>
    `;

    firstSheet.appendChild(imgBlock);
    attachBlockEvents(imgBlock);
    selectElement(imgBlock);
    showToast('🔲 Foto con marco polaroid insertada');
    saveToLocalStorage();
  }

  // Listener for Transparent PNG Sticker Upload
  if (sideImagePngStickerInput) {
    sideImagePngStickerInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        userUploadedAssets.unshift({ src: dataUrl, isSticker: true });
        renderUploadedGallery();
        insertPngStickerOntoCanvas(dataUrl);
      };
      reader.readAsDataURL(file);
      sideImagePngStickerInput.value = '';
    });
  }

  // Listener for Framed Polaroid Upload
  if (sideImagePolaroidInput) {
    sideImagePolaroidInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        userUploadedAssets.unshift({ src: dataUrl, isSticker: false });
        renderUploadedGallery();
        insertImageCardOntoCanvas(dataUrl);
      };
      reader.readAsDataURL(file);
      sideImagePolaroidInput.value = '';
    });
  }

  function getLiteratureImageSlot(typeLabel, iconName, defaultCaption) {
    const slot = document.createElement('div');
    slot.className = 'canvas-block literature-image-slot p-2.5 bg-surface-container/70 hover:bg-surface-container border-2 border-dashed border-outline-variant rounded-2xl shadow-xs text-center select-none relative group cursor-pointer my-1';
    slot.innerHTML = `
      <input type="file" accept="image/*" class="lit-img-file-input hidden" />
      <div class="lit-img-preview-area flex flex-col items-center justify-center p-3 rounded-xl hover:bg-black/5 transition-colors">
        <span class="material-symbols-outlined text-3xl text-secondary mb-1">${iconName}</span>
        <span class="text-xs font-bold text-secondary font-sans">${typeLabel}</span>
        <span class="text-[9px] text-on-surface-variant">(Clic para subir foto)</span>
      </div>
      <p contenteditable="true" class="text-center mt-1 outline-none font-bold text-xs font-sans text-on-surface">
        ${defaultCaption}
      </p>
    `;

    const fileInput = slot.querySelector('.lit-img-file-input');
    const previewArea = slot.querySelector('.lit-img-preview-area');

    previewArea.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        previewArea.innerHTML = `
          <img src="${event.target.result}" alt="${typeLabel}" class="max-h-36 w-auto max-w-full mx-auto object-contain rounded-xl shadow-xs" />
        `;
        saveToLocalStorage();
      };
      reader.readAsDataURL(file);
    });

    attachBlockEvents(slot);
    return slot;
  }

  // ══════════════════════════════════════════════════════════════════
  // 15. AUTO-DESIGN & SEPARATE LAYOUT CONTROLS
  // ══════════════════════════════════════════════════════════════════
  function applyAutoDesign(designId) {
    const d = AUTO_DESIGNS.find(x => x.id === designId);
    if (!d) return;

    currentAutoDesign = d.id;
    currentLayout = d.defaultLayout;
    setColorTheme(d.theme);
    setPaperPattern(d.pattern);
    applyGridMode(d.gridMode || '06');

    renderAestheticNote(currentSavedNoteData || getLastNoteData() || getDefaultSampleData());
    populateDrawerContent();
    saveToLocalStorage();
  }

  function applyLayoutOnly(layoutId) {
    currentLayout = layoutId;
    renderAestheticNote(currentSavedNoteData || getLastNoteData() || getDefaultSampleData());
    populateDrawerContent();
    saveToLocalStorage();
  }

  // ══════════════════════════════════════════════════════════════════
  // 16. AESTHETIC PASTEL KEYWORD HIGHLIGHTER (SMART STUDYGRAM STYLING)
  // ══════════════════════════════════════════════════════════════════
  function autoHighlightKeywords(text, useSecondary = false) {
    if (!text) return '';
    let out = text;

    const hlTag = 'hl-kw-yellow';

    // 1. Triple asterisks (explicit emphasis): highlight with pastel marker
    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, `<mark class="${hlTag}"><strong><em>$1</em></strong></mark>`);

    // 2. Double asterisks (**palabra clave**): HIGHLIGHT with pastel highlighter marker
    out = out.replace(/\*\*([^*]+)\*\*/g, `<mark class="${hlTag}"><strong>$1</strong></mark>`);

    // 3. Single asterisks (*obra o concepto*): format as stylized title
    out = out.replace(/\*([^*]+)\*/g, '<em class="font-bold text-on-surface">“$1”</em>');

    // 4. Format literary quotes nicely
    out = out.replace(/"([^"]{3,120})"/g, '<em class="font-bold text-on-surface">“$1”</em>');

    // 5. Clean up stray markdown artifacts
    out = out.replace(/:\*\*/g, ':').replace(/\*\*/g, '').replace(/\*/g, '');

    // 6. Highlight literary genres, movements, and key study concepts automatically
    const ACADEMIC_TERMS = [
      'novela epistolar', 'romanticismo europeo', 'romanticismo', 'teatro clásico griego', 
      'tragedia griega', 'tragedia', 'epopeya', 'épica griega arcaica', 'épica',
      'anagnórisis', 'peripecia', 'catarsis', 'hybris', 'hibris', 'hamartía', 
      'lance patético', 'ironía trágica', 'tres unidades', 'éxodo', 'párodos',
      'narrativo', 'dramático', 'lírico', 'versos', 'hexámetro dactílico',
      'corifeo', 'destino inevitable', 'parricidio', 'incesto'
    ];

    ACADEMIC_TERMS.forEach((term) => {
      const regex = new RegExp(`\\b(${term})\\b`, 'gi');
      out = out.replace(regex, `<mark class="${hlTag}"><strong>$1</strong></mark>`);
    });

    // 7. Highlight historical dates and centuries (e.g. 496 a. C., siglos VIII y VII a. C.)
    out = out.replace(/\b(\d{3,4}\s*(?:a\.\s*C\.|d\.\s*C\.|a\.C\.|d\.C\.))\b/gi, `<mark class="${hlTag}"><strong>$1</strong></mark>`);
    out = out.replace(/\b(siglos?\s+[IVXLCDM]+(?:\s+y\s+[IVXLCDM]+)?(?:\s+a\.\s*C\.|\s+d\.\s*C\.)?)\b/gi, `<mark class="${hlTag}"><strong>$1</strong></mark>`);

    return out;
  }

  // ══════════════════════════════════════════════════════════════════
  // 17. KEYWORD-BASED SEMANTIC PARSER (FILTRADO POR PALABRAS CLAVE)
  // ══════════════════════════════════════════════════════════════════
  function parseSmartRawText(rawText) {
    if (!rawText) return getDefaultSampleData();

    let fullRaw = rawText.trim();
    const rawLines = fullRaw.split('\n');

    let title = '';
    let author = '';

    // 1. EXTRACT CLEAN TITLE
    // Case A: Explicit title keyword (e.g. 'Título de la obra:', 'Título:', 'Obra:', 'Obra y Autor:')
    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i].trim();
      if (/^[*_#•\-\s]*(?:t[ií]tulo(?:\s+de\s+la\s+obra)?|obra(?:\s+y\s+autor)?)\s*:/i.test(line)) {
        let val = line.replace(/^[*_#•\-\s]*(?:t[ií]tulo(?:\s+de\s+la\s+obra)?|obra(?:\s+y\s+autor)?)[*_:\s]+/i, '').trim();
        const deMatch = val.match(/^([^*_.]+?)\s+de\s+([A-Za-zÀ-ÿ0-9\s.-]+)/i) ||
                        val.match(/^[*_]{1,3}([^*_]+)[*_]{1,3}\s+de\s+([A-Za-zÀ-ÿ0-9\s.-]+)/i);
        if (deMatch) {
          title = deMatch[1].replace(/[*_."']/g, '').trim();
          if (!author && deMatch[2]) author = deMatch[2].replace(/[*_."']/g, '').trim();
        } else {
          title = val.replace(/[*_."']/g, '').trim();
        }
        if (title) break;
      }
    }

    // 2. EXTRACT CLEAN AUTHOR (Requiere dos puntos ':' ej: 'Autor: Sófocles')
    if (!author) {
      for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i].trim();
        if (/^[*_#•\-\s]*(?:autor|escritor|dramaturgo|creador)\s*:/i.test(line)) {
          let val = line.replace(/^[*_#•\-\s]*(?:autor|escritor|dramaturgo|creador)[*_:\s]+/i, '').trim();
          author = val.replace(/[*_."']/g, '').trim();
          if (author) break;
        }
      }
    }

    // Case B: Standalone title on line 1 (e.g. '*Edipo Rey*' o '**Edipo Rey**' o 'Edipo Rey')
    if (!title) {
      for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i].trim();
        if (!line) continue;
        const candidate = line.replace(/[*_#•-]/g, '').trim();
        if (candidate && !/^(autor|escritor|dramaturgo|biograf|datos|personajes|resumen|temas|información)/i.test(candidate) && candidate.length < 60) {
          title = candidate;
          break;
        }
      }
    }

    // 3. REMOVE GREETINGS / PREAMBLE
    let clean = fullRaw.replace(/^[.,\s]*([¡!¿?]*\s*(perfecto|excelente|hola|claro|por supuesto|a continuación|aquí tienes|continuemos|pasamos)[^\n]*\n*)+/i, '').trim();

    // 4. PARSE SECTIONS LINE BY LINE USING KEYWORD ANCHORS
    const sections = [];
    let currentSec = null;

    function isSectionHeader(line, rawLine) {
      const trimmed = line.trim();
      if (!trimmed) return null;

      // If the line starts with an indented bullet or has a sub-bullet item like `* **Género:** ...`, it is an ITEM!
      if (/^[ \t]{2,}[*•\-]/.test(rawLine)) return null;
      if (/^[ \t]*[*•\-][ \t]+\*{1,3}[^*:]+\*{1,3}:[ \t]*\S+/.test(trimmed)) return null;

      // 1. Mini Resumen General (check before general 'resumen')
      if (/^[*_#•\-\s]*(?:mini\s+resumen(?:\s+general)?|resumen\s+general|argumento\s+general|conclusi[oó]n(?:\s+sint[eé]tica)?)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:mini\s+resumen(?:\s+general)?|resumen\s+general|argumento\s+general|conclusi[oó]n(?:\s+sint[eé]tica)?)[*_:\s]*/i, '').trim();
        return { label: 'Mini Resumen General', rest: rest };
      }
      // 2. Resumen del fragmento / Resumen
      if (/^[*_#•\-\s]*(?:resumen\s+del\s+fragmento(?:\s+seleccionado)?|resumen\s+del\s+[eé]xodo|resumen\s+del\s+cl[ií]max|resumen)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:resumen\s+del\s+fragmento(?:\s+seleccionado)?|resumen\s+del\s+[eé]xodo|resumen\s+del\s+cl[ií]max|resumen)[*_:\s]*/i, '').trim();
        return { label: 'Resumen', rest: rest };
      }
      // 3. Biografía
      if (/^[*_#•\-\s]*(?:biograf(?:ía|ia)(?:\s+y\s+datos)?|vida\s+y\s+obra|contexto(?:\s+biogr[aá]fico|\s+hist[oó]rico)?)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:biograf(?:ía|ia)(?:\s+y\s+datos)?|vida\s+y\s+obra|contexto(?:\s+biogr[aá]fico|\s+hist[oó]rico)?)[*_:\s]*/i, '').trim();
        return { label: 'Biografía', rest: rest };
      }
      // 4. Datos de la obra
      if (/^[*_#•\-\s]*(?:datos\s+de\s+la\s+obra|datos\s+t[eé]cnicos|marco\s+normativo|marco\s+te[oó]rico|fundamentos)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:datos\s+de\s+la\s+obra|datos\s+t[eé]cnicos|marco\s+normativo|marco\s+te[oó]rico|fundamentos)[*_:\s]*/i, '').trim();
        return { label: 'Datos de la Obra', rest: rest };
      }
      // 5. Personajes
      if (/^[*_#•\-\s]*(?:personajes(?:\s+principales|\s+y\s+roles)?|protagonistas)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:personajes(?:\s+principales|\s+y\s+roles)?|protagonistas)[*_:\s]*/i, '').trim();
        return { label: 'Personajes', rest: rest };
      }
      // 6. Temas
      if (/^[*_#•\-\s]*(?:temas(?:\s+centrales|\s+principales)?|conceptos\s+clave)\b/i.test(trimmed)) {
        let rest = trimmed.replace(/^[*_#•\-\s]*(?:temas(?:\s+centrales|\s+principales)?|conceptos\s+clave)[*_:\s]*/i, '').trim();
        return { label: 'Temas', rest: rest };
      }
      // 7. General Markdown ### Header
      if (/^###\s*\*{0,2}([^\n*#]+)\*{0,2}/i.test(trimmed)) {
        const m = trimmed.match(/^###\s*\*{0,2}([^\n*#]+)\*{0,2}/i);
        const rawH = m[1].replace(/[*_#:]/g, '').trim();
        if (!/^(título|obra|autor)$/i.test(rawH) && (!title || rawH.toLowerCase() !== title.toLowerCase())) {
          return { label: rawH, rest: '' };
        }
      }

      return null;
    }

    const lines = clean.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const trimmedLine = rawLine.trim();
      if (!trimmedLine || trimmedLine === '---') continue;

      // Skip title/author declaration lines with colon (e.g. 'Autor: Sófocles' or standalone title)
      if (/^[*_#•\-\s]*(?:t[ií]tulo(?:\s+de\s+la\s+obra)?|obra(?:\s+y\s+autor)?|autor|escritor|dramaturgo|creador)\s*:/i.test(trimmedLine)) {
        continue;
      }
      if (title && trimmedLine.replace(/[*_#•-]/g, '').trim().toLowerCase() === title.toLowerCase()) {
        continue;
      }

      const headerInfo = isSectionHeader(trimmedLine, rawLine);
      if (headerInfo) {
        currentSec = {
          title: headerInfo.label,
          items: [],
          paragraph: ''
        };
        sections.push(currentSec);

        // If the section line also had text right after the header:
        if (headerInfo.rest) {
          const restClean = headerInfo.rest.replace(/^[•*\-\s]+/, '').trim();
          if (restClean) {
            const kvMatch = restClean.match(/^\*{1,3}([^*:]+)\*{1,3}:?\s*(.*)/);
            if (kvMatch) {
              currentSec.items.push({
                key: kvMatch[1].replace(/[*_#]/g, '').trim(),
                val: kvMatch[2].replace(/^:+\s*/, '').trim()
              });
            } else {
              currentSec.paragraph = restClean;
            }
          }
        }
        continue;
      }

      // If we don't have a section yet, create a default "Información General" section
      if (!currentSec) {
        currentSec = {
          title: 'Información General',
          items: [],
          paragraph: ''
        };
        sections.push(currentSec);
      }

      // Process content line inside current section
      const cleanLine = trimmedLine.replace(/^[•*\-\s]+/, '').trim();
      if (!cleanLine) continue;

      // Key-value pair (e.g. "**Género literario:** Dramático." or "Edipo (Principal)")
      const kvMatch = cleanLine.match(/^\*{1,3}([^*:]+)\*{1,3}:?\s*(.*)/);
      if (kvMatch && (trimmedLine.startsWith('*') || trimmedLine.startsWith('-') || trimmedLine.startsWith('•') || cleanLine.includes(':'))) {
        currentSec.items.push({
          key: kvMatch[1].replace(/[*_#]/g, '').trim(),
          val: kvMatch[2].replace(/^:+\s*/, '').trim()
        });
      } else if (trimmedLine.startsWith('*') || trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) {
        currentSec.items.push({
          key: '',
          val: cleanLine
        });
      } else {
        if (currentSec.paragraph) {
          currentSec.paragraph += '<br><br>' + cleanLine;
        } else {
          currentSec.paragraph = cleanLine;
        }
      }
    }

    return {
      title: title || 'Edipo Rey',
      author: author || '',
      sections: sections
    };
  }

  // ══════════════════════════════════════════════════════════════════
  // 18. AUTOMATIC MULTI-PAGE A4 RENDERER (BALANCED REAL-TIME FLOW)
  // ══════════════════════════════════════════════════════════════════
  function renderAestheticNote(data) {
    if (!data) return;
    currentSavedNoteData = data;

    pagesContainer.innerHTML = '';
    pageCount = 1;

    let currentPageNum = 1;
    let currentPage = createPageSheet(1);
    pagesContainer.appendChild(currentPage);
    let currentSubarea = currentPage.querySelector('.canvas-elements-subarea');

    // Helper to calculate actual vertical content height used inside subarea
    function getSubareaUsedHeight(subarea) {
      let totalH = 0;
      Array.from(subarea.children).forEach(child => {
        const h = child.offsetHeight || child.scrollHeight || 0;
        totalH += h + 12;
      });
      return totalH;
    }

    // Helper to get or create page when current page reaches capacity
    function getNextPageSubarea() {
      currentPageNum++;
      pageCount = currentPageNum;
      currentPage = createPageSheet(currentPageNum);
      pagesContainer.appendChild(currentPage);
      currentSubarea = currentPage.querySelector('.canvas-elements-subarea');

      // Add neat top breadcrumb on continuation pages
      const contHeader = document.createElement('div');
      contHeader.className = 'text-center my-0.5 pb-1 border-b border-outline-variant/40';
      contHeader.innerHTML = `
        <span class="text-[10px] font-bold text-on-surface-variant font-sans uppercase tracking-widest bg-surface-container/60 px-3 py-0.5 rounded-full border border-outline-variant/40">
          ${data.title} • Continuación (Página ${currentPageNum})
        </span>
      `;
      currentSubarea.appendChild(contHeader);

      if (btnAddPageBottom) {
        btnAddPageBottom.querySelector('span:last-child').textContent = `+ Añadir Página ${pageCount + 1} (A4)`;
      }

      return currentSubarea;
    }

    // Dynamic Element Appender with True Safe A4 Boundary Check (780px for page 1, 860px for continuation)
    function appendWithOverflowCheck(element) {
      currentSubarea.appendChild(element);
      const limit = (currentPageNum === 1) ? 780 : 860;
      const usedH = getSubareaUsedHeight(currentSubarea);
      if (usedH > limit && currentSubarea.children.length > 1) {
        currentSubarea.removeChild(element);
        getNextPageSubarea();
        currentSubarea.appendChild(element);
      }
    }

    // 1. TITLE BLOCK WITH CLEAN AUTHENTIC STUDYGRAM STYLING
    const titleBlock = document.createElement('div');
    titleBlock.className = 'canvas-block text-center select-text my-0.5';

    let titleHtml = '';
    if (currentAutoDesign === 'airplaneslatte') {
      titleHtml = `
        <div class="airplanes-header max-w-xl mx-auto relative overflow-hidden py-3">
          <div class="absolute -top-3 left-6 text-amber-400/40 rotate-12 select-none"><span class="material-symbols-outlined text-4xl">flight</span></div>
          <div class="absolute -bottom-2 right-6 text-amber-400/40 -rotate-12 select-none"><span class="material-symbols-outlined text-3xl">flight</span></div>
          <h1 class="gn-brush-title-text text-amber-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'bluegridcollage') {
      titleHtml = `
        <div class="blue-grid-collage-header max-w-xl mx-auto shadow-md py-3">
          <h1 class="gn-brush-title-text text-white font-bold m-0 text-3xl drop-shadow-sm" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'pistachionormas') {
      titleHtml = `
        <div class="pistachio-double-header max-w-xl mx-auto py-2.5">
          <h1 class="gn-brush-title-text text-lime-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'glitterdental') {
      titleHtml = `
        <div class="glitter-washi-header max-w-xl mx-auto bg-emerald-50/90 border border-emerald-300 rounded-2xl p-3 shadow-xs relative">
          <div class="glitter-tape-top"></div>
          <h1 class="gn-brush-title-text text-emerald-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
          <div class="glitter-tape-bottom"></div>
        </div>
      `;
    } else if (currentAutoDesign === 'hardwaretimeline') {
      titleHtml = `
        <div class="bokeh-dots-header max-w-xl mx-auto py-3">
          <span class="bokeh-dot w-6 h-6 -top-2 left-6"></span>
          <span class="bokeh-dot w-4 h-4 -bottom-1 right-8"></span>
          <h1 class="gn-brush-title-text text-amber-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'washipink') {
      titleHtml = `
        <div class="washi-tape-header max-w-xl mx-auto relative p-3 bg-rose-50/80 border border-rose-200 rounded-2xl shadow-xs">
          <div class="washi-tape-strip-tl"></div>
          <div class="washi-tape-strip-br"></div>
          <h1 class="gn-brush-title-text text-rose-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'lavenderboxes') {
      titleHtml = `
        <div class="lavender-confetti-header max-w-xl mx-auto p-3 rounded-2xl shadow-xs">
          <h1 class="gn-brush-title-text text-purple-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'bubblecoral') {
      titleHtml = `
        <div class="bubble-circles-header text-center py-3">
          <div class="bubble-bg-circle-1"></div>
          <div class="bubble-bg-circle-2"></div>
          <div class="bubble-bg-circle-3"></div>
          <h1 class="gn-brush-title-text relative z-10 text-rose-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else if (currentAutoDesign === 'sagemedical') {
      titleHtml = `
        <div class="sage-dots-header py-3">
          <div class="sage-side-dots"><span></span><span></span><span></span></div>
          <h1 class="gn-brush-title-text text-emerald-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
          <div class="sage-side-dots"><span></span><span></span><span></span></div>
        </div>
      `;
    } else if (currentAutoDesign === 'kraftwashi') {
      titleHtml = `
        <div class="kraft-paper-header max-w-xl mx-auto relative rounded-xl shadow-xs py-3">
          <h1 class="gn-brush-title-text text-amber-950 font-bold m-0 text-3xl" contenteditable="true">${data.title}</h1>
        </div>
      `;
    } else {
      titleHtml = `
        <div class="gn-brush-title-container text-center my-1 py-2">
          <h1 class="gn-brush-title-text m-0 outline-none font-marker text-3xl" contenteditable="true">
            ${data.title}
          </h1>
        </div>
      `;
    }

    if (data.author) {
      titleHtml += `
        <div class="text-center -mt-0.5 mb-2">
          <span class="inline-flex items-center gap-1.5 text-xs font-bold text-on-surface-variant bg-surface-container/90 px-3 py-0.5 rounded-full border border-outline-variant/60 shadow-2xs font-sans">
            <span class="material-symbols-outlined text-sm text-primary">person</span>
            <span>Autor: <b>${data.author}</b></span>
          </span>
        </div>
      `;
    }

    titleBlock.innerHTML = titleHtml;
    attachBlockEvents(titleBlock);
    currentSubarea.appendChild(titleBlock);

    if (noteTitleInput) {
      noteTitleInput.value = data.title;
    }

    // 2. RENDER SECTIONS WITH ADAPTIVE STRUCTURAL LAYOUTS & OVERFLOW CHECKS
    const sections = data.sections || [];
    const isSummaryOrFragment = s => s.title.toLowerCase().includes('resumen') || s.title.toLowerCase().includes('argumento') || s.title.toLowerCase().includes('fragmento');
    const nonSummarySections = sections.filter(s => !isSummaryOrFragment(s));
    const summarySections = sections.filter(s => isSummaryOrFragment(s));

    if (currentLayout === 'cornell') {
      // ─── CORNELL METHOD LAYOUT (CLEAN & DIRECT) ───
      const cornellGrid = document.createElement('div');
      cornellGrid.className = 'grid grid-cols-12 gap-3 my-0.5 border-b-2 border-primary/30 pb-1.5';

      const cueCol = document.createElement('div');
      cueCol.className = 'col-span-4 flex flex-col gap-2 border-r-2 border-primary/30 pr-2';

      const cueSections = nonSummarySections.slice(0, Math.min(2, nonSummarySections.length));
      cueSections.forEach((sec, idx) => {
        cueCol.appendChild(buildSectionCard(sec, idx, false));
      });
      cornellGrid.appendChild(cueCol);

      const bodyCol = document.createElement('div');
      bodyCol.className = 'col-span-8 flex flex-col gap-2 pl-1';

      const bodySections = nonSummarySections.slice(2);
      bodySections.forEach((sec, idx) => {
        bodyCol.appendChild(buildSectionCard(sec, idx + 2, false));
      });
      cornellGrid.appendChild(bodyCol);
      appendWithOverflowCheck(cornellGrid);

      summarySections.forEach((sumSec, sIdx) => {
        appendWithOverflowCheck(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
      });

    } else if (currentLayout === 'bento') {
      // ─── BENTO GRID MODULAR LAYOUT (CLEAN & DIRECT) ───
      const bentoGrid = document.createElement('div');
      bentoGrid.className = 'grid grid-cols-12 gap-3 my-0.5';

      nonSummarySections.forEach((sec, idx) => {
        const card = buildSectionCard(sec, idx, false);
        const isWide = (idx % 4 === 0 || idx % 4 === 3);
        card.className += isWide ? ' col-span-7' : ' col-span-5 bg-surface-container/60';
        bentoGrid.appendChild(card);
      });
      appendWithOverflowCheck(bentoGrid);

      summarySections.forEach((sumSec, sIdx) => {
        appendWithOverflowCheck(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
      });

    } else if (currentLayout === 'hierarchy') {
      // ─── HIERARCHY & TREE LAYOUT (CLEAN & DIRECT) ───
      const treeGrid = document.createElement('div');
      treeGrid.className = 'grid grid-cols-1 md:grid-cols-2 gap-3 my-0.5';

      nonSummarySections.forEach((sec, idx) => {
        const card = buildSectionCard(sec, idx, false);
        treeGrid.appendChild(card);
      });
      appendWithOverflowCheck(treeGrid);

      summarySections.forEach((sumSec, sIdx) => {
        appendWithOverflowCheck(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
      });

    } else if (currentLayout === 'timeline') {
      // ─── SERPENTINE TIMELINE LAYOUT ───
      const timeGrid = document.createElement('div');
      timeGrid.className = 'grid grid-cols-2 md:grid-cols-3 gap-2.5 my-0.5';

      sections.forEach((sec, idx) => {
        const card = document.createElement('div');
        card.className = 'canvas-block serpentine-card p-3 bg-amber-50/80 border-2 border-amber-600 rounded-xl shadow-xs select-text';
        card.innerHTML = `
          <div class="text-xs font-bold text-amber-950 font-sans mb-0.5 flex items-center justify-between">
            <span>${sec.title}</span>
            <span class="text-[10px] text-amber-800 font-bold bg-amber-200/70 px-1 rounded">Etapa ${idx + 1}</span>
          </div>
          <p class="text-[12px] text-on-surface font-patrick leading-snug outline-none" contenteditable="true">
            ${sec.paragraph ? autoHighlightKeywords(sec.paragraph, false) : (sec.items ? sec.items.map(it => it.key ? `<strong>${it.key}:</strong> ${it.val}` : it.val).join('<br>') : '')}
          </p>
        `;
        attachBlockEvents(card);
        timeGrid.appendChild(card);
      });
      appendWithOverflowCheck(timeGrid);

    } else if (currentLayout === 'table') {
      // ─── MATRIX TABLE LAYOUT ───
      const matrixBox = document.createElement('div');
      matrixBox.className = 'canvas-block p-3 bg-transparent border border-outline-variant/60 rounded-xl shadow-xs my-0.5 select-text overflow-x-auto';
      
      let rowsHtml = '';
      sections.forEach((sec) => {
        if (sec.items && sec.items.length > 0) {
          sec.items.forEach(it => {
            rowsHtml += `
              <tr class="border-b border-outline-variant/30">
                <td class="p-1.5 font-bold text-primary font-sans text-xs outline-none" contenteditable="true">${sec.title}</td>
                <td class="p-1.5 font-bold text-on-surface text-xs outline-none" contenteditable="true">${it.key || 'Elemento'}</td>
                <td class="p-1.5 text-on-surface text-xs outline-none" contenteditable="true">${autoHighlightKeywords(it.val, false)}</td>
              </tr>
            `;
          });
        }
      });

      matrixBox.innerHTML = `
        <div class="flex items-center justify-between mb-1.5 border-b border-outline-variant/40 pb-1 font-sans">
          <span class="gn-pill gn-pill-peach flex items-center gap-1">
            <span class="material-symbols-outlined text-xs">table_chart</span> TABLA DE SÍNTESIS & ANÁLISIS
          </span>
          <span class="text-xs font-bold text-on-surface-variant">Matriz Estructurada</span>
        </div>
        <table class="w-full border-collapse text-left custom-study-table">
          <thead>
            <tr class="bg-surface-container font-bold text-xs">
              <th class="p-1.5 border border-outline-variant/50">Sección</th>
              <th class="p-1.5 border border-outline-variant/50">Concepto</th>
              <th class="p-1.5 border border-outline-variant/50">Detalle / Análisis</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml || '<tr><td colspan="3" class="p-1.5 text-center text-xs">Sin datos tabulares</td></tr>'}
          </tbody>
        </table>
      `;
      attachBlockEvents(matrixBox);
      appendWithOverflowCheck(matrixBox);

    } else if (currentLayout === 'mindmap') {
      // ─── MINDMAP VISUAL LAYOUT ───
      const mindmap = document.createElement('div');
      mindmap.className = 'canvas-block p-3.5 bg-purple-50/70 border-2 border-purple-300 rounded-2xl shadow-xs my-0.5 select-text';
      
      let nodesHtml = '';
      sections.forEach((sec, idx) => {
        nodesHtml += `
          <div class="p-2.5 bg-white rounded-xl border border-purple-200 text-left shadow-xs">
            <div class="font-bold text-xs text-purple-900 mb-1 flex items-center gap-1 font-sans">
              <span class="material-symbols-outlined text-xs">grain</span> ${sec.title}
            </div>
            <p class="text-[12px] font-patrick leading-snug outline-none" contenteditable="true">
              ${sec.paragraph ? autoHighlightKeywords(sec.paragraph, false) : (sec.items ? sec.items.slice(0, 2).map(it => it.key ? `<strong>${it.key}:</strong> ${it.val}` : it.val).join('<br>') : '')}
            </p>
          </div>
        `;
      });

      mindmap.innerHTML = `
        <div class="text-center font-bold text-base text-purple-950 font-sans mb-2.5 flex items-center justify-center gap-1">
          <span class="material-symbols-outlined text-base">hub</span> ${data.title} — Nodo Central
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          ${nodesHtml}
        </div>
      `;
      attachBlockEvents(mindmap);
      appendWithOverflowCheck(mindmap);

    } else if (currentLayout === 'literature_vintage') {
      // ─── 1. PERGAMINO ROMÁNTICO VINTAGE (2 FOTOS CON CINTA Y BIOGRAFÍA) ───
      const topVintageRow = document.createElement('div');
      topVintageRow.className = 'grid grid-cols-12 gap-3 my-0.5';

      const leftImgCol = document.createElement('div');
      leftImgCol.className = 'col-span-5 flex flex-col gap-2';
      leftImgCol.appendChild(getLiteratureImageSlot('Busto / Foto del Autor', 'account_box', 'Autor de la Obra'));
      leftImgCol.appendChild(getLiteratureImageSlot('Portada del Libro', 'auto_stories', `${data.title}`));
      topVintageRow.appendChild(leftImgCol);

      const rightBioCol = document.createElement('div');
      rightBioCol.className = 'col-span-7 flex flex-col gap-2';
      const firstSecs = nonSummarySections.slice(0, Math.min(2, nonSummarySections.length));
      firstSecs.forEach((sec, idx) => {
        rightBioCol.appendChild(buildSectionCard(sec, idx, false));
      });
      topVintageRow.appendChild(rightBioCol);
      appendWithOverflowCheck(topVintageRow);

      const remSecs = nonSummarySections.slice(2);
      if (remSecs.length > 0) {
        const remGrid = document.createElement('div');
        remGrid.className = 'grid grid-cols-2 gap-3 my-0.5';
        remSecs.forEach((sec, idx) => {
          remGrid.appendChild(buildSectionCard(sec, idx + 2, false));
        });
        appendWithOverflowCheck(remGrid);
      }

      summarySections.forEach((sumSec, sIdx) => {
        appendWithOverflowCheck(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
      });

    } else if (currentLayout === 'literature_split') {
      // ─── 2. TEATRO & ÉXODO (FOTO AUTOR EN BIO + FOTO PORTADA/ESCENA EN RESUMEN) ───
      const topRow = document.createElement('div');
      topRow.className = 'grid grid-cols-12 gap-3 my-0.5';
      const authorCol = document.createElement('div');
      authorCol.className = 'col-span-4';
      authorCol.appendChild(getLiteratureImageSlot('Busto del Autor', 'account_box', `${data.author || 'Autor'}`));
      topRow.appendChild(authorCol);

      const bioCol = document.createElement('div');
      bioCol.className = 'col-span-8 flex flex-col gap-2';
      if (nonSummarySections[0]) bioCol.appendChild(buildSectionCard(nonSummarySections[0], 0, false));
      topRow.appendChild(bioCol);
      appendWithOverflowCheck(topRow);

      const midSecs = nonSummarySections.slice(1);
      if (midSecs.length > 0) {
        const midGrid = document.createElement('div');
        midGrid.className = 'grid grid-cols-2 gap-3 my-0.5';
        midSecs.forEach((sec, idx) => {
          midGrid.appendChild(buildSectionCard(sec, idx + 1, false));
        });
        appendWithOverflowCheck(midGrid);
      }

      summarySections.forEach((sumSec, sIdx) => {
        const sumRow = document.createElement('div');
        sumRow.className = 'grid grid-cols-12 gap-3 my-0.5';
        const sumCardCol = document.createElement('div');
        sumCardCol.className = 'col-span-8';
        sumCardCol.appendChild(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
        sumRow.appendChild(sumCardCol);

        const coverCol = document.createElement('div');
        coverCol.className = 'col-span-4';
        coverCol.appendChild(getLiteratureImageSlot('Portada / Escena Clave', 'auto_stories', 'Escena Cumbre'));
        sumRow.appendChild(coverCol);
        appendWithOverflowCheck(sumRow);
      });

    } else {
      // ─── 3. CLÁSICO & MOODBOARD (2 FOTOS ARRIBA + 2 COLUMNAS DE ANÁLISIS) ───
      if (currentLayout === 'literature' || currentLayout === 'literature_moodboard') {
        const litRow = document.createElement('div');
        litRow.className = 'grid grid-cols-2 gap-3 my-0.5';
        litRow.appendChild(getLiteratureImageSlot('Busto / Foto del Autor', 'account_box', 'Autor de la Obra'));
        litRow.appendChild(getLiteratureImageSlot('Portada de la Obra', 'auto_stories', `${data.title} • Obra Cumbre`));
        appendWithOverflowCheck(litRow);
      }

      const twoColGrid = document.createElement('div');
      twoColGrid.className = 'grid grid-cols-2 gap-3 my-0.5';

      const leftCol = document.createElement('div');
      leftCol.className = 'flex flex-col gap-2.5';
      const rightCol = document.createElement('div');
      rightCol.className = 'flex flex-col gap-2.5';

      const mid = Math.ceil(nonSummarySections.length / 2);
      nonSummarySections.slice(0, mid).forEach((sec, idx) => {
        leftCol.appendChild(buildSectionCard(sec, idx, false));
      });
      nonSummarySections.slice(mid).forEach((sec, idx) => {
        rightCol.appendChild(buildSectionCard(sec, mid + idx, false));
      });

      twoColGrid.appendChild(leftCol);
      twoColGrid.appendChild(rightCol);
      appendWithOverflowCheck(twoColGrid);

      summarySections.forEach((sumSec, sIdx) => {
        appendWithOverflowCheck(buildSectionCard(sumSec, nonSummarySections.length + sIdx, true));
      });
    }

    // 3. TRAILING NOTE / QUESTION (Only if present in original text)
    if (data.trailingNote) {
      const sticky = document.createElement('div');
      sticky.className = 'canvas-block sticky-note p-3 bg-amber-100/90 border-b-2 border-amber-300 rounded-xl shadow-xs text-amber-950 select-text my-0.5';
      sticky.innerHTML = `
        <div class="flex items-center justify-between text-xs font-bold text-amber-900 mb-1 font-sans">
          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">help</span> NOTA DE ESTUDIO / EVALUACIÓN</span>
          <span class="material-symbols-outlined text-xs">grade</span>
        </div>
        <p class="font-patrick text-base leading-snug outline-none" contenteditable="true">
          ${autoHighlightKeywords(data.trailingNote, true)}
        </p>
      `;
      attachBlockEvents(sticky);
      appendWithOverflowCheck(sticky);
    }

    if (noteTitleInput && data.title) noteTitleInput.value = `${data.title} — Apunte A4`;
    pruneEmptyPages();
  }

  function buildSectionCard(sec, idx, isFullWidth) {
    const pillColors = ['peach', 'sage', 'pink', 'blue', 'yellow', 'purple'];
    const pillColor = pillColors[idx % pillColors.length];
    const icons = ['person', 'menu_book', 'format_list_bulleted', 'groups', 'summarize', 'lightbulb', 'school'];
    const iconName = icons[idx % icons.length];

    const card = document.createElement('div');
    card.className = `canvas-block gn-study-box p-3 bg-transparent border-0 select-text ${isFullWidth ? 'w-full my-1' : ''}`;

    let contentHtml = '';

    if (sec.items && sec.items.length > 0) {
      const listItemsHtml = sec.items.map((it, itemIdx) => {
        const useSecondary = (itemIdx % 2 === 1);
        if (it.key) {
          return `
            <li class="gn-note-item text-sm leading-snug outline-none list-none w-full" contenteditable="true">
              <span class="gn-bullet-dot"></span>
              <span class="flex-1 min-w-0 break-words">
                <strong class="font-bold text-on-surface tracking-wide mr-1">${it.key}:</strong>
                <span>${autoHighlightKeywords(it.val, useSecondary)}</span>
              </span>
            </li>
          `;
        } else {
          return `
            <li class="gn-note-item text-sm leading-snug outline-none list-none w-full" contenteditable="true">
              <span class="gn-bullet-dot"></span>
              <span class="flex-1 min-w-0 break-words">
                <span>${autoHighlightKeywords(it.val, useSecondary)}</span>
              </span>
            </li>
          `;
        }
      }).join('');

      contentHtml = `
        <ul class="space-y-1 pl-0 text-on-surface w-full list-none">
          ${listItemsHtml}
        </ul>
      `;
    }

    if (sec.paragraph) {
      contentHtml += `
        <p class="text-on-surface font-patrick text-base leading-relaxed mt-1 outline-none break-words" contenteditable="true">
          ${autoHighlightKeywords(sec.paragraph, false)}
        </p>
      `;
    }

    card.innerHTML = `
      <div class="flex items-center gap-1.5 mb-1.5">
        <span class="gn-pill gn-pill-${pillColor} flex items-center gap-1">
          <span class="material-symbols-outlined text-xs">${iconName}</span>
          <span>${sec.title.toUpperCase()}</span>
        </span>
      </div>
      ${contentHtml}
    `;
    attachBlockEvents(card);
    return card;
  }

  function getDefaultSampleData() {
    return parseSmartRawText(`¡Perfecto! Continuemos con el segundo gran resumen de tu material de estudio. Pasamos de la épica clásica a la tragedia griega con la obra cumbre de Sófocles: ***Edipo Rey***.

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

🧠 Si te estás preparando para tus evaluaciones, ¿te gustaría que elaboremos un **banco de preguntas y respuestas rápidas de opción múltiple** enfocado únicamente en la *peripecia*, *anagnórisis*, *hybris* y *lance patético* para que domines estos términos clave del examen?`);
  }

  // ══════════════════════════════════════════════════════════════════
  // 17. MAQUETADOR AUTOMÁTICO DE APUNTES (PEGAR TEXTO & DISEÑAR)
  // ══════════════════════════════════════════════════════════════════
  const loadSampleNoteBtn = document.getElementById('loadSampleNoteBtn');
  if (loadSampleNoteBtn) {
    loadSampleNoteBtn.addEventListener('click', () => {
      if (rawTextInput) {
        rawTextInput.value = `¡Perfecto! Continuemos con el segundo gran resumen de tu material de estudio. Pasamos de la épica clásica a la tragedia griega con la obra cumbre de Sófocles: ***Edipo Rey***.

### **Autor**
**Sófocles**.

---

### **Biografía**
*   **Vida:** Nació alrededor del **496 a. C. en Colono**, cerca de Atenas; falleció en el **406 a. C.**.
*   **Innovaciones:** Redujo el papel del coro e introdujo a **tres actores** simultáneos.
*   **Producción:** De sus 123 obras, solo se conservan 7 tragedias (*Edipo Rey, Antígona, Electra*).

---

### **Datos de la Obra**
*   **Género y especie:** Dramático — Tragedia.
*   **Estructura formal:** 1 solo acto que respeta las **tres unidades** clásicas.
*   **Conceptos clave:**
    *   **Anagnórisis:** Revelación y autorreconocimiento de la dolorosa verdad.
    *   **Peripecia:** Giro inesperado hacia la desgracia.
    *   **Catarsis:** Purificación espiritual por terror y compasión.

---

### **Personajes**
*   **Edipo (Principal):** Rey de Tebas; sufre de **hybris** (soberbia) y busca la verdad.
*   **Yocasta:** Reina de Tebas, madre y esposa de Edipo.
*   **Creonte:** Cuñado de Edipo; asume el poder tras la tragedia.
*   **Tiresias:** Adivino ciego de Tebas con sabiduría profética.

---

### **Temas**
*   **Tema principal:** El **destino inevitable** del ser humano.
*   **Temas secundarios:** La búsqueda de la verdad, la culpa, el orgullo trágico y la ceguera espiritual.

---

### **Resumen del Fragmento Seleccionado (Éxodo)**
Edipo entra en escena con los ojos reventados y cubierto de sangre, sumiendo al Corifeo en el horror. Califica su desgracia como una "nube de tinieblas e indomable" y explica que fue su propia mano la que ejecutó la ceguera. Creonte pide llevar a Edipo dentro del palacio; Edipo le suplica el destierro al monte Citerón y que cuide de sus dos hijas pequeñas.

---

### **Mini Resumen General**
Tebas sufre una peste y el oráculo advierte que cesará al castigar al asesino de Layo. Edipo investiga sin descanso hasta descubrir que él mismo mató a su padre y se casó con su madre. Yocasta se suicida y Edipo se arranca los ojos, partiendo al destierro.`;
        showToast('Ejemplo de apunte cargado');
      }
    });
  }

  function transformRawTextToNote() {
    const text = rawTextInput.value.trim();
    if (!text) {
      showToast('Por favor escribe o pega algún apunte primero');
      if (rawTextInput) rawTextInput.focus();
      return;
    }

    recordHistoryState();
    const data = parseSmartRawText(text);

    localStorage.setItem('jonsu_note_data', JSON.stringify(data));
    renderAestheticNote(data);
    showToast(`✨ Apunte maquetado: "${data.title}"`);
    autoFitSheet();
  }

  if (generateAiNoteBtn) generateAiNoteBtn.addEventListener('click', transformRawTextToNote);

  if (clearRawTextBtn) {
    clearRawTextBtn.addEventListener('click', () => {
      rawTextInput.value = '';
      rawTextInput.focus();
      showToast('Texto borrado');
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 18. EXPORT SYSTEM (PDF & PNG WITH ZERO SHIFT & PIXEL ACCURACY)
  // ══════════════════════════════════════════════════════════════════
  if (exportMenuBtn && exportDropdown) {
    exportMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      exportDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!exportMenuBtn.contains(e.target) && !exportDropdown.contains(e.target)) {
        exportDropdown.classList.add('hidden');
      }
    });
  }

  // Direct High-Precision Vector Print (0px Offset)
  if (exportPrintBtn) {
    exportPrintBtn.addEventListener('click', () => {
      exportDropdown.classList.add('hidden');
      deselectElement();
      showToast('Abriendo vista de impresión A4 / Guardar PDF (100% Vectorial)...');
      setTimeout(() => {
        window.print();
      }, 150);
    });
  }

  // High-Definition Zero-Drift Page Sheet Rasterizer (html-to-image Browser Engine)
  async function renderPageSheetToCanvas(pageEl, scale = 2) {
    await document.fonts.ready;

    const filterFn = (node) => {
      if (!node.classList) return true;
      if (node.classList.contains('block-drag-bar')) return false;
      if (node.classList.contains('block-resize-handle')) return false;
      if (node.classList.contains('block-delete-btn')) return false;
      if (node.classList.contains('page-print-guide')) return false;
      return true;
    };

    if (window.htmlToImage) {
      try {
        const canvas = await window.htmlToImage.toCanvas(pageEl, {
          pixelRatio: scale,
          backgroundColor: '#ffffff',
          filter: filterFn,
          cacheBust: false
        });
        return canvas;
      } catch (err) {
        console.warn('htmlToImage toCanvas error, falling back to toPng:', err);
        try {
          const dataUrl = await window.htmlToImage.toPng(pageEl, {
            pixelRatio: scale,
            backgroundColor: '#ffffff',
            filter: filterFn,
            cacheBust: false
          });
          const img = new Image();
          await new Promise((res, rej) => {
            img.onload = res;
            img.onerror = rej;
            img.src = dataUrl;
          });
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);
          return c;
        } catch (e2) {
          console.error('htmlToImage completely failed:', e2);
        }
      }
    }

    // Fallback to html2canvas if htmlToImage is not reachable
    return html2canvas(pageEl, {
      scale: scale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 1200
    });
  }

  // PDF Export
  if (exportPdfBtn) {
    exportPdfBtn.addEventListener('click', async () => {
      exportDropdown.classList.add('hidden');
      deselectElement();
      showToast('Generando PDF A4 de alta definición (100% Sin Desfase)...');

      const pages = Array.from(document.querySelectorAll('.a4-page-sheet'));
      if (!pages.length) return;

      const { jsPDF } = window.jspdf;
      const isHoriz = currentOrientation === 'horizontal';
      const pdf = new jsPDF(isHoriz ? 'l' : 'p', 'mm', 'a4');

      const prevTransform = pagesContainer.style.transform;
      pagesContainer.style.transform = 'scale(1)';
      document.body.offsetHeight; // Force reflow
      await new Promise(r => setTimeout(r, 120));

      for (let i = 0; i < pages.length; i++) {
        if (i > 0) pdf.addPage('a4', isHoriz ? 'l' : 'p');
        const pageEl = pages[i];
        const canvas = await renderPageSheetToCanvas(pageEl, 2);
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        pdf.addImage(imgData, 'JPEG', 0, 0, isHoriz ? 297 : 210, isHoriz ? 210 : 297, undefined, 'FAST');
      }

      pagesContainer.style.transform = prevTransform;
      pdf.save(`${noteTitleInput ? noteTitleInput.value : 'Apunte_Jonsu'}.pdf`);
      showToast('📄 PDF descargado con éxito');
    });
  }

  // PNG Export
  if (exportPngBtn) {
    exportPngBtn.addEventListener('click', async () => {
      exportDropdown.classList.add('hidden');
      deselectElement();
      showToast('Generando imagen HD (100% Sin Desfase)...');

      const pageEl = document.querySelector('.a4-page-sheet');
      if (!pageEl) return;

      const prevTransform = pagesContainer.style.transform;
      pagesContainer.style.transform = 'scale(1)';
      document.body.offsetHeight; // Force reflow
      await new Promise(r => setTimeout(r, 120));

      const filterFn = (node) => {
        if (!node.classList) return true;
        if (node.classList.contains('block-drag-bar')) return false;
        if (node.classList.contains('block-resize-handle')) return false;
        if (node.classList.contains('block-delete-btn')) return false;
        if (node.classList.contains('page-print-guide')) return false;
        return true;
      };

      try {
        let pngDataUrl = '';
        if (window.htmlToImage) {
          pngDataUrl = await window.htmlToImage.toPng(pageEl, {
            pixelRatio: 2,
            backgroundColor: '#ffffff',
            filter: filterFn
          });
        } else {
          const canvas = await renderPageSheetToCanvas(pageEl, 2);
          pngDataUrl = canvas.toDataURL('image/png');
        }

        pagesContainer.style.transform = prevTransform;
        const link = document.createElement('a');
        link.download = `${noteTitleInput ? noteTitleInput.value : 'Apunte_Jonsu'}.png`;
        link.href = pngDataUrl;
        link.click();
        showToast('✨ Imagen HD descargada (100% Sin Desfase)');
      } catch (err) {
        pagesContainer.style.transform = prevTransform;
        console.error(err);
        showToast('Error al exportar PNG');
      }
    });
  }

  // Google Drive Modal
  if (exportDriveDirectBtn) {
    exportDriveDirectBtn.addEventListener('click', () => {
      exportDropdown.classList.add('hidden');
      if (googleDriveModal) googleDriveModal.classList.remove('hidden');
    });
  }

  if (closeDriveModalBtn && googleDriveModal) {
    closeDriveModalBtn.addEventListener('click', () => googleDriveModal.classList.add('hidden'));
  }

  if (driveSaveJonsuBtn) {
    driveSaveJonsuBtn.addEventListener('click', () => {
      const state = {
        title: noteTitleInput.value,
        orientation: currentOrientation,
        gridMode: currentGridMode,
        theme: currentTheme,
        pattern: currentPattern,
        autoDesign: currentAutoDesign,
        layout: currentLayout,
        fontFamily: currentFontFamily,
        fontScope: currentFontScope,
        noteData: currentSavedNoteData
      };
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${noteTitleInput.value || 'Apunte'}.jonsu`;
      a.click();
      if (googleDriveModal) googleDriveModal.classList.add('hidden');
      showToast('Archivo .jonsu guardado para Google Drive');
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 18. TOAST & LOCAL STORAGE PERSISTENCE
  // ══════════════════════════════════════════════════════════════════
  let toastTimer = null;
  function showToast(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.remove('translate-y-12', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('translate-y-12', 'opacity-0', 'pointer-events-none');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2500);
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem('jonsu_state', JSON.stringify({
        gridMode: currentGridMode,
        theme: currentTheme,
        pattern: currentPattern,
        orientation: currentOrientation,
        autoDesign: currentAutoDesign,
        layout: currentLayout,
        fontFamily: currentFontFamily,
        fontScope: currentFontScope
      }));
    } catch {
      // ignore
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // 19. INITIAL BOOTSTRAP (CLEAN BLANK SHEET STARTUP)
  // ══════════════════════════════════════════════════════════════════
  initCanvaDock();
  populateDrawerContent();
  applyGridMode(currentGridMode);

  // Start with a clean blank A4 canvas (no default preloaded text)
  pagesContainer.innerHTML = '';
  pageCount = 1;
  const initialPage = createPageSheet(1);
  pagesContainer.appendChild(initialPage);
  if (noteTitleInput) noteTitleInput.value = 'Mi Apunte A4';

  setTimeout(() => {
    autoFitSheet();
  }, 400);

});
