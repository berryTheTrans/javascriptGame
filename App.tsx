import React, { useState, useMemo } from 'react';
import WorldMap from './components/WorldMap';
import ChallengeModal from './components/ChallengeModal';
import { Position, TileType, Badge } from './types';
import { CHALLENGES, BADGES } from './constants';
import { Trophy, Github, Star, CheckCircle2 } from 'lucide-react';
import { GeminiService } from './services/gemini';

const App: React.FC = () => {
  const [playerPosition, setPlayerPosition] = useState<Position>({ x: 1, y: 1 });
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);
  const [badges, setBadges] = useState<string[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  const handleMove = (newPos: Position) => {
    setPlayerPosition(newPos);
  };

  const handleInteract = (tileType: TileType) => {
    // Map tile types to challenge IDs
    const typeToId: Record<string, string> = {
      'CHALLENGE_VAR': 'CHALLENGE_VAR',
      'CHALLENGE_FUNC': 'CHALLENGE_FUNC',
      'CHALLENGE_LOOP': 'CHALLENGE_LOOP',
      'CHALLENGE_DOM': 'CHALLENGE_DOM',
    };
    
    const challengeKey = typeToId[tileType];
    if (challengeKey) {
      if (completedChallenges.includes(challengeKey)) {
        showNotification("You've already mastered this concept!", 2000);
      } else {
        setActiveChallengeId(challengeKey);
      }
    }
  };

  const showNotification = (msg: string, duration = 4000) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), duration);
  };

  const handleChallengeSuccess = async () => {
    if (!activeChallengeId) return;

    // Mark completed
    setCompletedChallenges(prev => [...prev, activeChallengeId]);
    
    // Award Badge
    const challenge = CHALLENGES[activeChallengeId];
    let badgeId = '';
    if (challenge.type === 'VARIABLE') badgeId = 'var-master';
    if (challenge.type === 'FUNCTION') badgeId = 'func-master';
    if (challenge.type === 'LOOP') badgeId = 'loop-master';
    if (challenge.type === 'DOM') badgeId = 'dom-master';

    if (badgeId && !badges.includes(badgeId)) {
      setBadges(prev => [...prev, badgeId]);
    }

    // Close modal
    setActiveChallengeId(null);

    // Get fun explanation from AI
    const explanation = await GeminiService.explainConcept(challenge.type.toLowerCase());
    showNotification(`Correct! ${explanation}`);
  };

  const collectedBadges = useMemo(() => {
    return BADGES.filter(b => badges.includes(b.id));
  }, [badges]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar / HUD */}
      <div className="w-full md:w-72 bg-slate-950 border-r border-slate-800 p-6 flex flex-col gap-8 shrink-0">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            JS Quest
          </h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">The Scripting Saga</p>
        </div>

        <div className="flex-1 space-y-6">
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
            <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              Progress
            </h3>
            <div className="w-full bg-slate-800 rounded-full h-2 mb-2">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(badges.length / BADGES.length) * 100}%` }}
              />
            </div>
            <p className="text-xs text-right text-slate-500">{badges.length} / {BADGES.length} Badges</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-purple-500" />
              Inventory
            </h3>
            {collectedBadges.length === 0 ? (
              <p className="text-xs text-slate-600 italic text-center py-4 border border-dashed border-slate-800 rounded-lg">
                No badges collected yet. <br/> Explore the map!
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {collectedBadges.map(badge => (
                  <div key={badge.id} className="flex items-center gap-3 bg-slate-900 p-3 rounded-lg border border-slate-800 animate-in slide-in-from-left-2">
                    <div className="p-2 bg-slate-800 rounded-md text-emerald-400">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-200">{badge.name}</div>
                      <div className="text-[10px] text-slate-500">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800">
           <a href="#" className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-400 transition-colors">
            <Github size={14} />
            <span>Open Source Learning</span>
           </a>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-10 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        
        {/* World Title Overlay */}
        <div className="absolute top-6 left-6 md:left-auto text-slate-500/20 text-9xl font-black select-none pointer-events-none">
          WORLD_1
        </div>

        {/* Game Board */}
        <div className="z-10 w-full max-w-2xl">
          <WorldMap 
            playerPosition={playerPosition}
            completedChallenges={completedChallenges}
            onMove={handleMove}
            onInteract={handleInteract}
          />
        </div>

        {/* Global Notifications */}
        {notification && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-slate-800 text-slate-200 px-6 py-3 rounded-full shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
            <span className="text-2xl">✨</span>
            <span className="font-medium text-sm md:text-base">{notification}</span>
          </div>
        )}

        {/* Challenge Modal */}
        {activeChallengeId && (
          <ChallengeModal 
            challenge={CHALLENGES[activeChallengeId]}
            onClose={() => setActiveChallengeId(null)}
            onSuccess={handleChallengeSuccess}
          />
        )}

      </div>
    </div>
  );
};

export default App;
