import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { Terminal, Trash2, Pause, Play, ChevronDown } from 'lucide-react';

export function SystemLog() {
  const systemEvents = useSimulationStore(state => state.systemEvents);
  const isLoggingPaused = useSimulationStore(state => state.isLoggingPaused);
  const toggleLogging = useSimulationStore(state => state.toggleLogging);
  const clearLogs = useSimulationStore(state => state.clearLogs);

  const scrollRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Memoize logs for performance
  const renderedLogs = useMemo(() => systemEvents, [systemEvents]);

  // Smart Auto-scroll Logic
  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [renderedLogs, autoScroll]);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    setAutoScroll(isAtBottom);
    setShowScrollButton(!isAtBottom);
  };

  const scrollToBottom = () => {
    setAutoScroll(true);
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth'
    });
  };

  // Helper for color coding
  const getLogStyles = (type) => {
    switch (type) {
      case 'error': return 'text-cyber-neonPink border-l-cyber-neonPink bg-cyber-neonPink/5';
      case 'warning': return 'text-yellow-400 border-l-yellow-400 bg-yellow-400/5';
      case 'success': return 'text-cyber-neonGreen border-l-cyber-neonGreen bg-cyber-neonGreen/5';
      default: return 'text-cyber-neonBlue border-l-cyber-neonBlue bg-cyber-neonBlue/5';
    }
  };

  return (
    <GlassCard className="flex flex-col h-[400px] border-white/10 overflow-hidden relative group">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyber-neonBlue/10 rounded">
            <Terminal size={16} className="text-cyber-neonBlue" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">System Console</h3>
            <p className="text-[10px] text-cyber-lightGray font-mono">Live Kernel & Scheduler Logs</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={toggleLogging}
            title={isLoggingPaused ? "Resume Logging" : "Pause Logging"}
            className="p-2 hover:bg-white/5 rounded text-cyber-lightGray hover:text-white transition-all"
          >
            {isLoggingPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button 
            onClick={clearLogs}
            title="Clear Console"
            className="p-2 hover:bg-white/5 rounded text-cyber-lightGray hover:text-cyber-neonPink transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Log Container */}
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto custom-scrollbar pr-2 flex flex-col gap-1.5 font-mono text-[11px]"
      >
        {renderedLogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-cyber-lightGray/30 italic gap-2">
             <Terminal size={24} className="opacity-10" />
             <p>Console ready. Awaiting events...</p>
          </div>
        ) : (
          renderedLogs.map((log, i) => {
            if (typeof log === 'string') return (
              <div key={i} className="px-3 py-1.5 border-l-2 border-white/10 text-white/50">
                {log}
              </div>
            );

            const tickStr = log?.tick !== undefined ? log.tick.toString().padStart(4, '0') : '????';

            return (
              <div 
                key={i} 
                className={`px-3 py-1.5 rounded-r border-l-2 flex gap-3 group/item transition-colors hover:bg-white/5 ${getLogStyles(log?.type)}`}
              >
                <span className="opacity-40 whitespace-nowrap shrink-0">
                  [{tickStr}]
                </span>
                <span className="flex-1 leading-normal select-text cursor-text">
                  {log?.message || 'Empty log message'}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Scroll to Bottom Button */}
      {showScrollButton && (
        <button 
          onClick={scrollToBottom}
          className="absolute bottom-4 right-6 bg-cyber-neonBlue text-cyber-darker px-3 py-1.5 rounded-full text-[10px] font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-1.5 animate-bounce hover:scale-105 transition-transform"
        >
          <ChevronDown size={12} /> LATEST LOGS
        </button>
      )}

      {/* Status Bar */}
      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-cyber-lightGray/50">
        <div className="flex items-center gap-3">
          <span>BUFFER: {renderedLogs.length}/200</span>
          <span className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${isLoggingPaused ? 'bg-yellow-500' : 'bg-cyber-neonGreen animate-pulse'}`} />
            {isLoggingPaused ? 'PAUSED' : 'LIVE'}
          </span>
        </div>
        <span>NEXUS-OS KERNEL V1.0</span>
      </div>
    </GlassCard>
  );
}
