import axios from 'axios';

const aiService = {
  async generate(prompt, systemPrompt, temperature = 0.7) {
    try {
      const response = await axios.post('/api/generate', {
        prompt,
        systemPrompt,
        temperature
      });
      return response.data.result;
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  },

  async correctText(text) {
    const systemPrompt = `Eres un corrector académico experto. Tu tarea es corregir la ortografía, gramática, puntuación y mejorar la claridad y estilo de este texto, manteniendo el tono académico. Devuelve solo el texto corregido.`;
    return this.generate(text, systemPrompt);
  },

  async generateTableOfContents(text) {
    const systemPrompt = `Analiza el siguiente texto y genera una tabla de contenido detallada con títulos y subtítulos. Formato: Lista con viñetas.`;
    return this.generate(text, systemPrompt);
  },

  async suggestAcademicStyle(text) {
    const systemPrompt = `Eres un asesor de estilo académico. Revisa el siguiente texto y sugiere mejoras en la terminología, coherencia y estructura para que cumpla con los estándares de una tesis o publicación científica.`;
    return this.generate(text, systemPrompt);
  },

  async generateCitations(text, format = 'APA') {
    const systemPrompt = `Extrae las referencias bibliográficas mencionadas en el texto y formatéalas según el estilo ${format}.`;
    return this.generate(text, systemPrompt);
  },

  async summarizeContent(text) {
    const systemPrompt = `Resume el siguiente contenido académico de forma concisa pero capturando los puntos clave, la metodología y los resultados principales.`;
    return this.generate(text, systemPrompt);
  },

  async organizeChapters(text) {
    const systemPrompt = `Organiza el siguiente contenido en capítulos y secciones lógicas. Identifica títulos y subtítulos apropiados. Devuelve el contenido estructurado con marcadores Markdown (# para títulos, ## para subtítulos).`;
    return this.generate(text, systemPrompt);
  }
};

export default aiService;
