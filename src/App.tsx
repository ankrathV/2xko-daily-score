import { useState } from 'react';

const App = () => {
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [rank, setRank] = useState('');

  const incrementWins = () => setWins(prev => prev + 1);
  const decrementWins = () => setWins(prev => Math.max(0, prev - 1));
  const incrementLosses = () => setLosses(prev => prev + 1);
  const decrementLosses = () => setLosses(prev => Math.max(0, prev - 1));
  const resetCounters = () => {
    setWins(0);
    setLosses(0);
  };

  return (
    <div className='min-h-screen bg-black flex flex-col items-center justify-center p-8 gap-8'>
      <div className='relative'>
        <div
          className='relative px-6 py-4 rounded-xl overflow-hidden'
          style={{
            background:
              'linear-gradient(135deg, rgba(20, 20, 30, 0.95) 0%, rgba(30, 30, 45, 0.95) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            boxShadow:
              '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            animation: 'fadeInScale 0.5s ease-out',
          }}
        >
          <div
            className='absolute top-0 left-0 right-0 h-px'
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(0, 212, 255, 0.6) 50%, transparent 100%)',
            }}
          />

          <div
            className='text-center text-sm font-semibold mb-2'
            style={{
              color: 'rgba(0, 212, 255, 0.85)',
              textShadow: '0 0 6px rgba(0, 212, 255, 0.3)',
            }}
          >
            {rank}
          </div>

          <div
            className='text-center text-xs font-medium tracking-widest uppercase mb-1'
            style={{ color: 'rgba(255, 255, 255, 0.7)' }}
          >
            Today's Run
          </div>

          <div className='flex items-center justify-center gap-4'>
            <div className='flex items-center gap-1.5'>
              <span
                className='text-lg font-bold'
                style={{
                  color: '#00ff88',
                  textShadow: '0 0 8px rgba(0, 255, 136, 0.3)',
                }}
              >
                {wins}
              </span>
              <span
                className='text-xs font-medium opacity-90'
                style={{ color: '#00ff88' }}
              >
                W
              </span>
            </div>

            <div
              className='w-px h-6'
              style={{
                background:
                  'linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
              }}
            />

            <div className='flex items-center gap-1.5'>
              <span
                className='text-lg font-bold'
                style={{
                  color: '#ff6b6b',
                  textShadow: '0 0 8px rgba(255, 107, 107, 0.3)',
                }}
              >
                {losses}
              </span>
              <span
                className='text-xs font-medium opacity-90'
                style={{ color: '#ff6b6b' }}
              >
                L
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-gray-900 p-6 rounded-lg border border-gray-700'>
        <h3 className='text-white text-lg font-semibold mb-4 text-center'>
          Control Panel
        </h3>

        <div className='mb-6'>
          <label className='block text-gray-300 text-sm font-medium mb-2'>
            Current Rank
          </label>
          <input
            type='text'
            value={rank}
            onChange={e => setRank(e.target.value)}
            className='w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500'
            placeholder='Enter rank (e.g., Platinum II)'
          />
        </div>

        <div className='grid grid-cols-2 gap-6'>
          <div>
            <h4 className='text-green-400 font-medium mb-3 text-center'>
              Wins: {wins}
            </h4>
            <div className='flex gap-2'>
              <button
                onClick={decrementWins}
                className='flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors'
              >
                -
              </button>
              <button
                onClick={incrementWins}
                className='flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors'
              >
                +
              </button>
            </div>
          </div>

          <div>
            <h4 className='text-red-400 font-medium mb-3 text-center'>
              Losses: {losses}
            </h4>
            <div className='flex gap-2'>
              <button
                onClick={decrementLosses}
                className='flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors'
              >
                -
              </button>
              <button
                onClick={incrementLosses}
                className='flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors'
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={resetCounters}
          className='w-full mt-6 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded transition-colors'
        >
          Reset Counters
        </button>
      </div>

      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default App;
