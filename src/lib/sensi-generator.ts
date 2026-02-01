'use client';

type SensitivityLevel = 'low' | 'medium' | 'high';

const getRandomNumber = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getRandomItem = <T>(items: T[]): T => {
  return items[Math.floor(Math.random() * items.length)];
};

export const generateAndroidSettings = (sensitivityLevel: SensitivityLevel) => {
  let dpi: number;
  let cursorSpeed: number;

  switch (sensitivityLevel) {
    case 'low':
      dpi = getRandomNumber(400, 520);
      cursorSpeed = getRandomNumber(1, 40);
      break;
    case 'medium':
      dpi = getRandomNumber(521, 680);
      cursorSpeed = getRandomNumber(41, 80);
      break;
    case 'high':
      dpi = getRandomNumber(681, 900);
      cursorSpeed = getRandomNumber(81, 120);
      break;
  }

  const animationScale = getRandomItem(['0.5x', '1x', '1.5x']);

  return {
    'DPI': dpi,
    'Velocidade do cursor': cursorSpeed,
    'Escala de animação': animationScale,
  };
};

export const generateIosSettings = (sensitivityLevel: SensitivityLevel) => {
  let cycles: number;
  let mobileCursor: string;
  let mobileCursorSpeed: number;
  let mouseKeys: string;
  let trackingSensitivity: string;
  let movementTolerance: string;

  switch (sensitivityLevel) {
    case 'low':
      cycles = getRandomNumber(1, 4);
      mobileCursor = 'Individual';
      mobileCursorSpeed = getRandomNumber(1, 40);
      mouseKeys = 'Mínimo';
      trackingSensitivity = 'Mínimo';
      movementTolerance = 'Mínimo';
      break;
    case 'medium':
      cycles = getRandomNumber(4, 7);
      mobileCursor = 'Refinado';
      mobileCursorSpeed = getRandomNumber(41, 80);
      mouseKeys = 'Meio';
      trackingSensitivity = 'Meio';
      movementTolerance = 'Meio';
      break;
    case 'high':
      cycles = getRandomNumber(7, 10);
      mobileCursor = 'Preciso';
      mobileCursorSpeed = getRandomNumber(81, 120);
      mouseKeys = 'Máximo';
      trackingSensitivity = 'Máximo';
      movementTolerance = 'Máximo';
      break;
  }

  const autoScan = getRandomItem([1.00, 1.35, 0.25, 0.30]);
  const pauseOnFirstItem = getRandomItem([true, false]);
  const movementRepetition = getRandomItem([1.00, 1.35, 0.25, 0.30, 0.50]);

  return {
    'Escaneamento Automático': `${autoScan.toFixed(2)}s`,
    'Pausar no Primeiro Item': pauseOnFirstItem ? 'Ativado' : 'Desativado',
    'Repetição de Movimento': `${movementRepetition.toFixed(2)}s`,
    'Pressão Longa': '1.00s',
    'Ciclos': cycles,
    'Cursor Móvel': mobileCursor,
    'Velocidade do Cursor Móvel': mobileCursorSpeed,
    'Teclas do Mouse': mouseKeys,
    'Sensibilidade do Rastreamento': trackingSensitivity,
    'Tolerância do Movimento': movementTolerance,
  };
};
