import { useState, useEffect, useCallback } from 'react';
import { Grid, TileData, Direction, GameOptions, GameCharacter } from '../types';
import { GRID_SIZE, CHARACTER_SETS } from '../constants';

let tileIdCounter = 1;

const createEmptyGrid = (): Grid => Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

const getRandomEmptyCell = (grid: Grid): { r: number; c: number } | null => {
  const emptyCells = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === null) {
        emptyCells.push({ r, c });
      }
    }
  }
  if (emptyCells.length === 0) return null;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
};

const addRandomTile = (grid: Grid, options: GameOptions): Grid => {
  const { characterSet, lineIndex } = options;
  const newGrid = grid.map(row => [...row]);
  const cell = getRandomEmptyCell(newGrid);
  if (cell) {
    const selectedSet = CHARACTER_SETS[characterSet];
    const lines = selectedSet.lines;
    
    // Calculate the starting level (index in the flat map) for the selected line
    let startLevel = 0;
    for (let i = 0; i < lineIndex; i++) {
      startLevel += lines[i].length;
    }

    const selectedLine = lines[lineIndex];

    // Add one of the first two characters of the selected line, ensuring we don't go out of bounds if the line has only 1 character.
    const offset = Math.random() < 0.9 ? 0 : (selectedLine.length > 1 ? 1 : 0);
    const level = startLevel + offset;
    
    newGrid[cell.r][cell.c] = { id: tileIdCounter++, level, isNew: true };
  }
  return newGrid;
};

const areGridsEqual = (gridA: Grid, gridB: Grid): boolean => {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (gridA[r][c]?.id !== gridB[r][c]?.id || gridA[r][c]?.level !== gridB[r][c]?.level) {
        return false;
      }
    }
  }
  return true;
};

const moveAndMerge = (line: (TileData | null)[]): { newLine: (TileData | null)[]; points: number } => {
  const filtered = line.filter(Boolean) as TileData[];
  const newLine: (TileData | null)[] = [];
  let points = 0;
  let i = 0;
  while (i < filtered.length) {
    if (i + 1 < filtered.length && filtered[i].level === filtered[i + 1].level) {
      const newLevel = filtered[i].level + 1;
      newLine.push({ id: tileIdCounter++, level: newLevel, isMerged: true });
      points += Math.pow(2, newLevel + 1);
      i += 2;
    } else {
      newLine.push(filtered[i]);
      i++;
    }
  }
  while (newLine.length < GRID_SIZE) {
    newLine.push(null);
  }
  return { newLine, points };
};

const transposeGrid = (grid: Grid): Grid => {
  const newGrid = createEmptyGrid();
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      newGrid[c][r] = grid[r][c];
    }
  }
  return newGrid;
};

const canMove = (grid: Grid): boolean => {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === null) return true; // Empty cell exists
      if (r + 1 < GRID_SIZE && grid[r][c]?.level === grid[r+1][c]?.level) return true; // Vertical merge
      if (c + 1 < GRID_SIZE && grid[r][c]?.level === grid[r][c+1]?.level) return true; // Horizontal merge
    }
  }
  return false;
};

export const useGameLogic = (options: GameOptions | null) => {
  const [grid, setGrid] = useState<Grid>(createEmptyGrid());
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => Number(localStorage.getItem('bestScore') || 0));
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameMap, setGameMap] = useState<GameCharacter[] | null>(null);

  const resetGame = useCallback(() => {
    if (!options) return;
    
    tileIdCounter = 1;
    let newGrid = createEmptyGrid();
    newGrid = addRandomTile(newGrid, options);
    newGrid = addRandomTile(newGrid, options);
    setGrid(newGrid);
    setScore(0);
    setIsGameOver(false);
  }, [options]);

  useEffect(() => {
    if (options) {
      setGameMap(CHARACTER_SETS[options.characterSet].map);
      resetGame();
    } else {
      setGameMap(null);
      setGrid(createEmptyGrid());
    }
  }, [options, resetGame]);

  const move = useCallback((direction: Direction) => {
    if (isGameOver || !options) return;

    let currentGrid: Grid = grid.map(row => row.map(tile => tile ? { ...tile, isNew: false, isMerged: false } : null));
    let newGrid = createEmptyGrid();
    let moved = false;
    let points = 0;

    if (direction === 'left' || direction === 'right') {
      for (let r = 0; r < GRID_SIZE; r++) {
        const line = currentGrid[r];
        const orderedLine = direction === 'left' ? line : [...line].reverse();
        const { newLine, points: p } = moveAndMerge(orderedLine);
        newGrid[r] = direction === 'left' ? newLine : newLine.reverse();
        points += p;
      }
    } else { // 'up' or 'down'
      currentGrid = transposeGrid(currentGrid);
      for (let r = 0; r < GRID_SIZE; r++) {
        const line = currentGrid[r];
        const orderedLine = direction === 'up' ? line : [...line].reverse();
        const { newLine, points: p } = moveAndMerge(orderedLine);
        newGrid[r] = direction === 'up' ? newLine : newLine.reverse();
        points += p;
      }
      newGrid = transposeGrid(newGrid);
    }

    moved = !areGridsEqual(grid, newGrid);

    if (moved) {
      const gridWithNewTile = addRandomTile(newGrid, options);
      setGrid(gridWithNewTile);
      const newScore = score + points;
      setScore(newScore);
      if (newScore > bestScore) {
        setBestScore(newScore);
        localStorage.setItem('bestScore', String(newScore));
      }
      if (!canMove(gridWithNewTile)) {
        setIsGameOver(true);
      }
    }
  }, [grid, score, bestScore, isGameOver, options]);

  return { grid, score, bestScore, isGameOver, move, resetGame, gameMap };
};