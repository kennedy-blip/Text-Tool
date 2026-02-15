// ML Processing Utilities
// These are mock functions - in a real app, these would call actual ML APIs

export const rephraseText = (text: string): string => {
  const words = text.split(' ');
  const synonyms: Record<string, string[]> = {
    'the': ['this', 'that', 'our', 'the specific', 'the particular'],
    'is': ['represents', 'signifies', 'embodies', 'constitutes', 'forms'],
    'and': ['plus', 'along with', 'together with', 'as well as', 'in addition to'],
    'to': ['toward', 'in order to', 'for the purpose of', 'so as to', 'with the aim of'],
    'in': ['within', 'inside', 'during', 'throughout', 'amidst'],
    'of': ['belonging to', 'pertaining to', 'regarding', 'concerning', 'about'],
    'for': ['intended for', 'designed for', 'purposed for', 'meant for', 'created for'],
    'with': ['accompanied by', 'together with', 'in conjunction with', 'alongside', 'combined with'],
    'on': ['upon', 'atop', 'positioned on', 'situated on', 'located on'],
    'at': ['located at', 'positioned at', 'situated at', 'found at', 'placed at'],
    'machine': ['computational', 'algorithmic', 'automated', 'systematic', 'digital'],
    'learning': ['acquisition', 'development', 'evolution', 'progression', 'advancement'],
    'artificial': ['synthetic', 'simulated', 'computer-generated', 'digital', 'virtual'],
    'intelligence': ['cognition', 'reasoning', 'understanding', 'comprehension', 'insight'],
    'data': ['information', 'facts', 'statistics', 'metrics', 'measurements'],
    'system': ['framework', 'structure', 'architecture', 'setup', 'configuration'],
    'process': ['procedure', 'method', 'approach', 'technique', 'strategy'],
    'analysis': ['examination', 'investigation', 'study', 'review', 'assessment'],
    'model': ['framework', 'paradigm', 'template', 'pattern', 'archetype'],
    'algorithm': ['procedure', 'methodology', 'process', 'technique', 'approach']
  };

  return words.map(word => {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
    const synonymList = synonyms[cleanWord];
    if (synonymList && Math.random() > 0.7) {
      const synonym = synonymList[Math.floor(Math.random() * synonymList.length)];
      return word === word.toUpperCase() ? synonym.toUpperCase() : 
             word[0] === word[0].toUpperCase() ? synonym.charAt(0).toUpperCase() + synonym.slice(1) : synonym;
    }
    return word;
  }).join(' ');
};

export const summarizeText = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length <= 3) return text;
  
  const summaryLength = Math.max(2, Math.floor(sentences.length * 0.3));
  const selectedSentences = [];
  
  // Prefer sentences with key terms
  const keyTerms = ['important', 'key', 'main', 'primary', 'essential', 'critical', 'significant'];
  
  for (let i = 0; i < sentences.length && selectedSentences.length < summaryLength; i++) {
    const sentence = sentences[i].trim();
    const hasKeyTerm = keyTerms.some(term => sentence.toLowerCase().includes(term));
    
    if (hasKeyTerm || i === 0 || i === sentences.length - 1) {
      selectedSentences.push(sentence);
    }
  }
  
  // If we don't have enough sentences, add more
  while (selectedSentences.length < summaryLength) {
    const randomIndex = Math.floor(Math.random() * sentences.length);
    const sentence = sentences[randomIndex].trim();
    if (!selectedSentences.includes(sentence)) {
      selectedSentences.push(sentence);
    }
  }
  
  return selectedSentences.map(s => s + '.').join(' ');
};

export const humanizeText = (text: string): string => {
  const replacements: Record<string, string> = {
    'utilize': 'use',
    'commence': 'start',
    'terminate': 'end',
    'endeavor': 'try',
    'ascertain': 'find out',
    'approximately': 'about',
    'subsequent': 'next',
    'prior': 'before',
    'facilitate': 'help',
    'implement': 'use',
    'optimize': 'improve',
    'leverage': 'use',
    'synergize': 'work together',
    'paradigm': 'pattern',
    'methodology': 'method',
    'utilization': 'use',
    'functionality': 'feature',
    'capability': 'ability',
    'parameter': 'setting',
    'configuration': 'setup',
    'deployment': 'launch',
    'integration': 'connection',
    'automation': 'automatic process',
    'algorithmic': 'step-by-step',
    'computational': 'computer-based',
    'analytical': 'detailed',
    'quantitative': 'measured',
    'qualitative': 'descriptive'
  };

  let result = text;
  Object.entries(replacements).forEach(([formal, informal]) => {
    const regex = new RegExp(`\\b${formal}\\b`, 'gi');
    result = result.replace(regex, informal);
  });

  // Add some natural language patterns
  result = result.replace(/It is important to note that/g, 'Remember that');
  result = result.replace(/In conclusion/g, 'To sum up');
  result = result.replace(/Furthermore/g, 'Also');
  result = result.replace(/However/g, 'But');
  result = result.replace(/Therefore/g, 'So');
  result = result.replace(/Consequently/g, 'As a result');

  return result;
};

export const convertToBullets = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  return sentences.map(sentence => {
    const trimmed = sentence.trim();
    return `• ${trimmed.charAt(0).toUpperCase() + trimmed.slice(1)}`;
  }).join('\n');
};

export const convertToNumbers = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  return sentences.map((sentence, index) => {
    const trimmed = sentence.trim();
    return `${index + 1}. ${trimmed.charAt(0).toUpperCase() + trimmed.slice(1)}`;
  }).join('\n');
};

export const highlightKeyPoints = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length === 0) return text;
  
  const keyIndices = new Set<number>();
  const keyTerms = ['important', 'key', 'main', 'primary', 'essential', 'critical', 'significant', 
                   'must', 'should', 'necessary', 'vital', 'crucial', 'fundamental'];
  
  // First, mark sentences with key terms
  sentences.forEach((sentence, index) => {
    if (keyTerms.some(term => sentence.toLowerCase().includes(term))) {
      keyIndices.add(index);
    }
  });
  
  // Also mark first and last sentences if we don't have enough highlights
  if (keyIndices.size < Math.min(3, sentences.length)) {
    keyIndices.add(0);
    if (sentences.length > 1) keyIndices.add(sentences.length - 1);
  }
  
  // Add some random highlights if still not enough
  while (keyIndices.size < Math.min(4, sentences.length)) {
    const randomIndex = Math.floor(Math.random() * sentences.length);
    keyIndices.add(randomIndex);
  }
  
  return sentences.map((sentence, index) => {
    const trimmed = sentence.trim();
    if (keyIndices.has(index)) {
      return `<mark class="key-point">${trimmed.charAt(0).toUpperCase() + trimmed.slice(1)}</mark>`;
    }
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }).join('. ') + (text.trim().endsWith('.') ? '' : '.');
};

// Simulate ML processing delay
export const simulateProcessing = (ms: number = 1500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};