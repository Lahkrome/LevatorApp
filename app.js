import React, { useState, useEffect, useRef } from 'react';
import { Play, Clock, ChevronRight, Trophy, Shield, Zap, RotateCcw, X, Video, Info } from 'lucide-react';

// --- DATOS (Extrados del JSON y PDF) ---

const EXERCISE_DATA = {
  "Empujes": [
    { "name": "Push Up Tradicional", "difficulty_stars": 1, "youtube_short_link": "https://www.youtube.com/shorts/qIFiXofWOc0" },
    { "name": "Jack Push Up", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/k0DyktCAoZ4" },
    { "name": "Tyson Push Up", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/epPs5NxiuZI" },
    { "name": "Push Up con Caídas Laterales", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/je73U-46_WE" },
    { "name": "Push Up en Trijeras", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/ffjBW9GAIIU" },
    { "name": "Push Up Hindú", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/AE9Qjw2MfrA" },
    { "name": "Push Up en Diamante", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/gr1B97TQw3w" },
    { "name": "Push Up Explosivos", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/_HQ2q2MbzNg" },
    { "name": "Power Pick Push Up", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/1fbwkdq7XEM" }
  ],
  "Brazos": [
    { "name": "Push Up Cerrado Tricep", "difficulty_stars": 1, "youtube_short_link": "https://www.youtube.com/shorts/QhWPKFhL2pQ" },
    { "name": "Parcial Hundú", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/q_AHAkEdAmE" },
    { "name": "Push Up Centurión", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/eWC6BHRa30k" },
    { "name": "Push Up Hindú", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/AE9Qjw2MfrA" },
    { "name": "Push Up de Escorpión", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/x7cYJKDet5w" },
    { "name": "Pick Push Up Lateral", "difficulty_stars": 3, "youtube_short_link": "https://youtube.com/shorts/iNFrew9urAY" },
    { "name": "Push Up Hindú Invertida", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/Yke7WJTVXZs" },
    { "name": "Escorpión Laterales", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/fHzRa6jG6QQ" },
    { "name": "Tornillo Corporal", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/watch?v=jkFyfeRF4ws" },
    { "name": "Escorpión Hindú", "difficulty_stars": 4, "youtube_short_link": "https://youtube.com/shorts/Tip9RuhFDBI" }
  ],
  "Core": [
    { "name": "Plancha", "difficulty_stars": 1, "youtube_short_link": "https://www.youtube.com/watch?v=dzitYG1qyCE" },
    { "name": "Escaladas Frontales", "difficulty_stars": 1, "youtube_short_link": "https://www.youtube.com/shorts/XoVrH_jx3Wg" },
    { "name": "Escaladas Cruzadas", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/xXQULqSVLFE" },
    { "name": "Deslizamientos", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/rOm_4JsE_Ws" },
    { "name": "Deslizamientos Oblicuo", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/T9jqXPBIZYY" },
    { "name": "Deslizamientos en Círculos", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/ExJlNLAxndE" },
    { "name": "Puente", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/E6CxyFmONII" },
    { "name": "Barridas Trasversales", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/CHxiJ3yHWNE" }
  ],
  "Pierna": [
    { "name": "Sentadilla", "difficulty_stars": 1, "youtube_short_link": "https://www.youtube.com/shorts/3usbBlDLqaY" },
    { "name": "Sentadilla Laterales", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/jHacsP2zvuM" },
    { "name": "Estocadas con Caída Trasera", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/vRZRWwrT6q8" },
    { "name": "Sentadilla con Salto", "difficulty_stars": 2, "youtube_short_link": "https://www.youtube.com/shorts/Fx7xl7SG96Y" },
    { "name": "Frog Jump", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/1w3B99UVS3g" },
    { "name": "Estocadas con Salto Intercaladas", "difficulty_stars": 3, "youtube_short_link": "https://www.youtube.com/shorts/_v_0sdoBf4I" },
    { "name": "Búlgara", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/Hqxc7oyFJY0" },
    { "name": "Pistol Squat", "difficulty_stars": 4, "youtube_short_link": "https://www.youtube.com/shorts/8pTGOwVXQ8c" }
  ]
};

const RANKS = [
  {
    id: 'campesino',
    title: 'Campesino',
    icon: <Shield className="w-8 h-8 text-amber-800" />,
    color: 'bg-amber-100 border-amber-800 text-amber-900',
    buttonColor: 'bg-amber-700 hover:bg-amber-800',
    difficulty_allowed: 1,
    restTime: 45,
    structure: [
      { type: 'Empujes', sets: 3, reps: 3, isTime: false },
      { type: 'Brazos', sets: 2, reps: 4, isTime: false },
      { type: 'Core', sets: 2, reps: 20, isTime: true, unit: 'segundos' }
    ],
    comboMultiplier: 1,
    description: "Tu viaje comienza aquí. Vence a Tarkus para ganar tu lugar."
  },
  {
    id: 'recluta',
    title: 'Recluta',
    icon: <Shield className="w-8 h-8 text-green-700" />,
    color: 'bg-green-50 border-green-700 text-green-900',
    buttonColor: 'bg-green-700 hover:bg-green-800',
    difficulty_allowed: 2,
    restTime: 45,
    structure: [ /* Estructura placeholder para futura expansión */
      { type: 'Empujes', sets: 3, reps: 5, isTime: false },
      { type: 'Brazos', sets: 2, reps: 6, isTime: false },
      { type: 'Core', sets: 2, reps: 30, isTime: true, unit: 'segundos' }
    ],
    comboMultiplier: 1,
    description: "Demuestra tu disciplina ante Fugax. (Próximamente)"
  }
];

// --- UTILIDADES ---

const getYoutubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  // Handle shorts specifically if standard regex misses, though standard usually catches 'watch'.
  // Shorts urls often look like youtube.com/shorts/ID
  if (url.includes('/shorts/')) {
      const parts = url.split('/shorts/');
      return parts[1].split('?')[0]; // Remove query params
  }
  return (match && match[2].length === 11) ? match[2] : null;
};

// --- COMPONENTES ---

const VideoModal = ({ isOpen, onClose, url, title }) => {
  if (!isOpen) return null;
  const videoId = getYoutubeId(url);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
      <div className="relative w-full max-w-lg bg-black rounded-lg overflow-hidden shadow-2xl border border-gray-700">
        <div className="flex justify-between items-center p-3 bg-gray-900 text-white">
          <h3 className="font-bold text-sm truncate pr-4">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded-full">
            <X size={24} />
          </button>
        </div>
        <div className="aspect-[9/16] w-full relative bg-black">
          {videoId ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="flex items-center justify-center h-full text-white">Error al cargar video</div>
          )}
        </div>
      </div>
    </div>
  );
};

const Timer = ({ initialTime, onFinish, autoStart = false, label = "Tiempo" }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(autoStart);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (onFinish) onFinish();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onFinish]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
  };

  const progress = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-32 h-32 flex items-center justify-center">
         {/* Ring Background */}
         <svg className="absolute w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-200" />
            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" 
              className="text-orange-500 transition-all duration-1000 ease-linear" 
              strokeDasharray={377} 
              strokeDashoffset={377 - (377 * progress) / 100} 
            />
         </svg>
         <div className="text-4xl font-bold text-gray-800">{timeLeft}s</div>
      </div>
      <div className="mt-4 flex gap-4">
        <button onClick={toggle} className={`px-6 py-2 rounded-full font-bold text-white shadow transition ${isActive ? 'bg-orange-400 hover:bg-orange-500' : 'bg-green-600 hover:bg-green-700'}`}>
          {isActive ? 'Pausar' : 'Iniciar'}
        </button>
        <button onClick={reset} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700">
          <RotateCcw size={20} />
        </button>
      </div>
      <span className="text-sm text-gray-500 mt-2">{label}</span>
    </div>
  );
};

const App = () => {
  const [currentStep, setCurrentStep] = useState('menu'); // menu, setup, workout, summary
  const [selectedRank, setSelectedRank] = useState(null);
  const [userRoutine, setUserRoutine] = useState({}); // { 'Empujes': exerciseObj, 'Brazos': exerciseObj... }
  const [workoutState, setWorkoutState] = useState({
    blockIndex: 0, // Index of structure array (e.g. 0 = empujes, 1 = brazos)
    setIndex: 0,   // Current set number (0 to totalSets - 1)
    phase: 'exercise', // 'exercise' or 'rest'
  });
  const [showVideo, setShowVideo] = useState(false);

  const handleSelectRank = (rank) => {
    if (rank.id !== 'campesino') return; // Solo demo campesino por ahora
    setSelectedRank(rank);
    setCurrentStep('setup');
    setUserRoutine({});
  };

  const handleSelectExercise = (type, exercise) => {
    setUserRoutine(prev => ({
      ...prev,
      [type]: exercise
    }));
  };

  const canStartWorkout = () => {
    if (!selectedRank) return false;
    // Check if all types in structure have an exercise selected
    return selectedRank.structure.every(block => userRoutine[block.type]);
  };

  const startWorkout = () => {
    setWorkoutState({
      blockIndex: 0,
      setIndex: 0,
      phase: 'exercise'
    });
    setCurrentStep('workout');
  };

  const nextPhase = () => {
    const currentBlock = selectedRank.structure[workoutState.blockIndex];
    
    if (workoutState.phase === 'exercise') {
      // If just finished exercise, go to rest (unless it was the very last thing? No, usually rest between sets)
      // If it was the last set of the last block, finish.
      const isLastSetOfBlock = workoutState.setIndex >= currentBlock.sets - 1;
      const isLastBlock = workoutState.blockIndex >= selectedRank.structure.length - 1;

      if (isLastSetOfBlock && isLastBlock) {
        setCurrentStep('summary');
      } else {
        setWorkoutState(prev => ({ ...prev, phase: 'rest' }));
      }
    } else {
      // If finished rest, go to next set or next block
      const isLastSetOfBlock = workoutState.setIndex >= currentBlock.sets - 1;
      
      if (isLastSetOfBlock) {
        // Move to next block
        setWorkoutState({
          blockIndex: workoutState.blockIndex + 1,
          setIndex: 0,
          phase: 'exercise'
        });
      } else {
        // Move to next set in same block
        setWorkoutState(prev => ({
          ...prev,
          setIndex: prev.setIndex + 1,
          phase: 'exercise'
        }));
      }
    }
  };

  // --- VISTAS ---

  const renderMenu = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-gray-800 tracking-tighter mb-2">LEVATOR</h1>
        <p className="text-gray-600">Sistema de progresión por rangos</p>
      </div>
      
      <div className="grid gap-4">
        {RANKS.map((rank) => (
          <div 
            key={rank.id}
            onClick={() => handleSelectRank(rank)}
            className={`relative overflow-hidden rounded-xl border-2 p-6 transition-all transform 
              ${rank.id === 'campesino' ? 'cursor-pointer hover:scale-105 shadow-lg hover:shadow-xl border-amber-600 bg-amber-50' : 'opacity-60 cursor-not-allowed bg-gray-100 border-gray-300 grayscale'}
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm border border-gray-200">
                  {rank.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{rank.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <Zap size={14} />
                    <span>Dificultad: {rank.difficulty_allowed} Estrella{rank.difficulty_allowed > 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>
              {rank.id === 'campesino' ? (
                <ChevronRight className="text-amber-600" />
              ) : (
                <span className="text-xs font-bold bg-gray-300 text-gray-500 px-2 py-1 rounded">BLOQUEADO</span>
              )}
            </div>
            <p className="mt-4 text-sm text-gray-600 italic">"{rank.description}"</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSetup = () => {
    if (!selectedRank) return null;

    return (
      <div className="animate-fadeIn pb-24">
        <button 
          onClick={() => setCurrentStep('menu')} 
          className="mb-6 text-gray-500 flex items-center gap-2 hover:text-gray-800 font-medium"
        >
          <RotateCcw size={16} /> Volver a Rangos
        </button>

        <div className="mb-8 p-6 bg-white rounded-xl shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            {selectedRank.icon} Configura tu Entrenamiento
          </h2>
          <p className="text-gray-600">
            Para el rango <strong>{selectedRank.title}</strong>, debes elegir ejercicios de nivel {selectedRank.difficulty_allowed} ★.
          </p>
        </div>

        <div className="space-y-8">
          {selectedRank.structure.map((block, idx) => {
            const exercises = EXERCISE_DATA[block.type] || [];
            const allowedExercises = exercises.filter(ex => ex.difficulty_stars <= selectedRank.difficulty_allowed);
            const isSelected = !!userRoutine[block.type];

            return (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className={`p-4 border-b flex justify-between items-center ${isSelected ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{block.type}</h3>
                    <span className="text-xs font-bold text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                      {block.sets} series x {block.reps} {block.isTime ? 'seg' : 'reps'}
                    </span>
                  </div>
                  {isSelected && <div className="bg-green-500 text-white rounded-full p-1"><Trophy size={16}/></div>}
                </div>
                
                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {allowedExercises.map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectExercise(block.type, ex)}
                      className={`p-3 rounded-lg text-left text-sm transition-all border flex justify-between items-center
                        ${userRoutine[block.type]?.name === ex.name 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-[1.02]' 
                          : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'}
                      `}
                    >
                      <span>{ex.name}</span>
                      <div className="flex">
                        {[...Array(ex.difficulty_stars)].map((_, starI) => (
                          <span key={starI} className={userRoutine[block.type]?.name === ex.name ? "text-yellow-300" : "text-yellow-400"}>★</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex justify-center">
            <button
              disabled={!canStartWorkout()}
              onClick={startWorkout}
              className={`w-full max-w-md py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all
                ${canStartWorkout() 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white transform hover:-translate-y-1' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
              `}
            >
              {canStartWorkout() ? <><Play size={24} fill="currentColor" /> COMENZAR BATALLA</> : 'Selecciona todos los ejercicios'}
            </button>
        </div>
      </div>
    );
  };

  const renderWorkout = () => {
    const currentBlockConfig = selectedRank.structure[workoutState.blockIndex];
    const currentExercise = userRoutine[currentBlockConfig.type];
    const isRest = workoutState.phase === 'rest';

    // Calculations for progress bar
    const totalSteps = selectedRank.structure.reduce((acc, curr) => acc + curr.sets, 0) * 2; // *2 for rest phases roughly
    // Simple progress calc
    const currentStepCount = selectedRank.structure.slice(0, workoutState.blockIndex).reduce((acc, curr) => acc + curr.sets, 0) + workoutState.setIndex + 1;
    const totalSetsTotal = selectedRank.structure.reduce((acc, curr) => acc + curr.sets, 0);

    return (
      <div className="h-full flex flex-col animate-slideUp">
        {/* Header Info */}
        <div className="flex justify-between items-center mb-6">
           <div className="text-sm font-bold text-gray-400">
             Rango {selectedRank.title}
           </div>
           <div className="text-sm font-bold text-orange-600">
             Serie {currentStepCount} / {totalSetsTotal}
           </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          
          {isRest ? (
             <div className="w-full max-w-sm bg-blue-50 rounded-3xl p-8 border-4 border-blue-100 shadow-inner">
                <h2 className="text-3xl font-black text-blue-800 mb-2">DESCANSO</h2>
                <p className="text-blue-600 mb-8">Recupera el aliento, soldado.</p>
                <Timer 
                  initialTime={selectedRank.restTime} 
                  onFinish={() => { /* Optional: play sound */ }} 
                  autoStart={true}
                  label="Tiempo Restante"
                />
                <p className="mt-8 text-sm text-gray-500">Siguiente: {currentExercise.name}</p>
             </div>
          ) : (
            <div className="w-full max-w-sm">
              {/* Exercise Card */}
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                 <div className="bg-gray-900 text-white p-4 flex justify-between items-center">
                    <span className="font-bold uppercase tracking-widest text-xs text-gray-400">{currentBlockConfig.type}</span>
                    <div className="flex gap-1">
                        {[...Array(currentExercise.difficulty_stars)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-xs">★</span>
                        ))}
                    </div>
                 </div>
                 
                 <div className="p-8">
                    <h2 className="text-2xl font-black text-gray-800 mb-2 leading-tight">{currentExercise.name}</h2>
                    <div className="my-6 flex justify-center">
                        <div className="bg-orange-100 text-orange-800 px-6 py-3 rounded-2xl font-mono text-4xl font-bold border-2 border-orange-200 inline-block">
                            {currentBlockConfig.reps}
                            <span className="text-sm ml-2 font-sans font-normal text-gray-600">
                                {currentBlockConfig.isTime ? '"' : ' reps'}
                            </span>
                        </div>
                    </div>

                    {currentBlockConfig.isTime ? (
                       <div className="mb-6">
                         <Timer initialTime={currentBlockConfig.reps} autoStart={false} label="Duración" />
                       </div>
                    ) : (
                      <div className="h-4"></div> /* Spacer */
                    )}

                    <div className="mt-4">
                        <button 
                            onClick={() => setShowVideo(true)}
                            className="flex items-center justify-center gap-2 w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors"
                        >
                            <Video size={20} />
                            Ver cómo se hace
                        </button>
                    </div>
                 </div>
                 <div className="bg-gray-50 p-4 border-t border-gray-100 text-center text-sm text-gray-500">
                    Serie {workoutState.setIndex + 1} de {currentBlockConfig.sets}
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-8 pb-6">
            <button 
                onClick={nextPhase}
                className="w-full py-5 rounded-2xl bg-gray-900 hover:bg-black text-white text-xl font-bold shadow-xl transform transition hover:scale-[1.02] active:scale-95"
            >
                {isRest ? 'CONTINUAR' : 'SERIE COMPLETADA'}
            </button>
            <button 
              onClick={() => setCurrentStep('setup')} 
              className="w-full mt-4 text-gray-400 hover:text-red-500 text-sm font-bold py-2"
            >
              ABORTAR MISIÓN
            </button>
        </div>

        {/* Modal Video */}
        <VideoModal 
            isOpen={showVideo} 
            onClose={() => setShowVideo(false)} 
            url={currentExercise.youtube_short_link} 
            title={currentExercise.name} 
        />
      </div>
    );
  };

  const renderSummary = () => (
    <div className="flex flex-col items-center justify-center h-full animate-popIn text-center space-y-6">
        <div className="relative">
            <div className="absolute inset-0 bg-yellow-200 rounded-full filter blur-xl opacity-50 animate-pulse"></div>
            <Trophy size={80} className="text-yellow-500 relative z-10" />
        </div>
        
        <h2 className="text-4xl font-black text-gray-800">¡MISIÓN CUMPLIDA!</h2>
        <p className="text-gray-600 max-w-xs">
            Has completado el entrenamiento del rango <strong>{selectedRank.title}</strong>.
            Tómate un descanso y prepárate para el siguiente desafío.
        </p>

        <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100 w-full max-w-xs">
            <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">Resumen de Batalla</h3>
            {Object.entries(userRoutine).map(([type, ex]) => (
                <div key={type} className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">{type}:</span>
                    <span className="font-medium text-gray-800">{ex.name}</span>
                </div>
            ))}
        </div>

        <button 
            onClick={() => setCurrentStep('menu')}
            className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full shadow-lg transition-colors"
        >
            Volver al Cuartel
        </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-100 font-sans selection:bg-orange-200">
      <div className="max-w-lg mx-auto min-h-screen bg-white shadow-2xl overflow-hidden flex flex-col relative">
        {/* Top Bar Decoration */}
        <div className="h-2 bg-gradient-to-r from-orange-700 via-yellow-500 to-orange-700"></div>
        
        <main className="flex-1 p-6 overflow-y-auto">
          {currentStep === 'menu' && renderMenu()}
          {currentStep === 'setup' && renderSetup()}
          {currentStep === 'workout' && renderWorkout()}
          {currentStep === 'summary' && renderSummary()}
        </main>
      </div>

      {/* Global Styles for animation */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes popIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-slideUp { animation: slideUp 0.5s ease-out; }
        .animate-popIn { animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      `}</style>
    </div>
  );
};

export default App;
