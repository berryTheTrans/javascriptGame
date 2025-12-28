import React, { useEffect } from 'react';
import { LEVEL_MAP, TILE_MAPPING } from '../constants';
import { Position, TileType } from '../types';
import { User, Lock, Box, Code2, Repeat, Layout } from 'lucide-react';

interface WorldMapProps {
  playerPosition: Position;
  completedChallenges: string[];
  onMove: (newPos: Position) => void;
  onInteract: (tileType: TileType) => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ playerPosition, completedChallenges, onMove, onInteract }) => {

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      let dx = 0;
      let dy = 0;

      switch (e.key) {
        case 'ArrowUp': case 'w': dy = -1; break;
        case 'ArrowDown': case 's': dy = 1; break;
        case 'ArrowLeft': case 'a': dx = -1; break;
        case 'ArrowRight': case 'd': dx = 1; break;
        default: return;
      }

      const newX = playerPosition.x + dx;
      const newY = playerPosition.y + dy;

      // Boundary check
      if (newY < 0 || newY >= LEVEL_MAP.length || newX < 0 || newX >= LEVEL_MAP[0].length) return;

      const tileCode = LEVEL_MAP[newY][newX];
      const tileType = TILE_MAPPING[tileCode];

      if (tileType === 'WALL') return; // Collision

      onMove({ x: newX, y: newY });
      
      // If it's a challenge tile, trigger interaction
      if (tileType.startsWith('CHALLENGE')) {
        onInteract(tileType);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerPosition, onMove, onInteract]);

  const getTileIcon = (type: TileType, isCompleted: boolean) => {
    if (isCompleted) return <div className="text-green-500 text-xs font-bold">✓</div>;
    
    switch (type) {
      case 'CHALLENGE_VAR': return <Box className="w-5 h-5 text-yellow-400 animate-pulse" />;
      case 'CHALLENGE_FUNC': return <Code2 className="w-5 h-5 text-blue-400 animate-pulse" />;
      case 'CHALLENGE_LOOP': return <Repeat className="w-5 h-5 text-purple-400 animate-pulse" />;
      case 'CHALLENGE_DOM': return <Layout className="w-5 h-5 text-pink-400 animate-pulse" />;
      case 'WALL': return null;
      default: return null;
    }
  };

  const getTileColor = (type: TileType, x: number, y: number) => {
    if (type === 'WALL') return 'bg-slate-800 border-slate-700 shadow-inner';
    if (x === playerPosition.x && y === playerPosition.y) return 'bg-slate-700'; // Player tile background
    return 'bg-slate-900/50';
  };

  return (
    <div className="relative p-4 bg-slate-950 rounded-xl border border-slate-800 shadow-2xl overflow-hidden">
      <div 
        className="grid gap-1"
        style={{ 
          gridTemplateColumns: `repeat(${LEVEL_MAP[0].length}, minmax(0, 1fr))`,
          width: 'fit-content',
          margin: '0 auto'
        }}
      >
        {LEVEL_MAP.map((row, y) => (
          row.map((cell, x) => {
            const type = TILE_MAPPING[cell];
            const isCompleted = false; // Simplified for visual, logic handled in parent
            
            return (
              <div 
                key={`${x}-${y}`}
                className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-md transition-colors duration-200 ${getTileColor(type, x, y)}`}
              >
                {/* Render Tile Content */}
                {type !== 'WALL' && type !== 'EMPTY' && (
                  getTileIcon(type, false)
                )}

                {/* Render Player */}
                {x === playerPosition.x && y === playerPosition.y && (
                  <div className="absolute z-10 text-emerald-400 animate-bounce">
                    <User className="w-8 h-8 fill-current" />
                  </div>
                )}
              </div>
            );
          })
        ))}
      </div>
      <div className="mt-4 text-center text-slate-500 text-sm font-mono">
        Use Arrow Keys or WASD to Move
      </div>
    </div>
  );
};

export default WorldMap;
