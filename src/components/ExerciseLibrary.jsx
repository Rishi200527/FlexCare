import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Play, Flame, RefreshCw } from 'lucide-react';
import './ExerciseLibrary.css';

export default function ExerciseLibrary() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedExercise, setExpandedExercise] = useState(null);

  const categories = ['All', 'Neck', 'Shoulder', 'Lower Back', 'Knee', 'Hip & Ankle'];

  const exercises = [
    {
      id: 1,
      title: "Chin Tucks",
      category: "Neck",
      target: "Deep Cervical Flexors",
      difficulty: "Easy",
      sets: "3",
      reps: "10",
      hold: "5s",
      summary: "Strengthens deep neck muscles to improve forward head posture.",
      steps: [
        "Sit or stand upright with shoulders relaxed.",
        "Look straight ahead and gently pull your chin straight back, as if making a double chin.",
        "Keep your head level; do not tilt your head down.",
        "Hold for 5 seconds, then relax to starting position."
      ],
      tip: "Imagine sliding your head straight backwards along a flat table.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 2,
      title: "Scapular Squeezes",
      category: "Shoulder",
      target: "Rhomboids & Middle Trapezius",
      difficulty: "Easy",
      sets: "3",
      reps: "12",
      hold: "5s",
      summary: "Improves shoulder blade mobility and corrects rounded shoulder posture.",
      steps: [
        "Sit or stand tall with arms relaxed at your sides.",
        "Squeeze your shoulder blades together, drawing them downwards and backwards.",
        "Do not shrug your shoulders up toward your ears.",
        "Hold for 5 seconds, then slowly release."
      ],
      tip: "Imagine trying to squeeze a pencil between your shoulder blades.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 3,
      title: "Shoulder External Rotation",
      category: "Shoulder",
      target: "Rotator Cuff (Infraspinatus)",
      difficulty: "Medium",
      sets: "3",
      reps: "15",
      hold: "None",
      summary: "Strengthens critical rotator cuff muscles for shoulder stability.",
      steps: [
        "Hold a light resistance band with both hands, elbows bent to 90 degrees at your sides.",
        "Keeping your elbows tucked firmly against your ribs, slowly pull your hands apart.",
        "Rotate your forearms outward as far as comfortable.",
        "Slowly return to the starting position controlling the resistance."
      ],
      tip: "Place a rolled towel between your elbow and ribs to ensure correct form.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 4,
      title: "Cat-Cow Stretch",
      category: "Lower Back",
      target: "Spinal Erectors & Core Mobility",
      difficulty: "Easy",
      sets: "2",
      reps: "10 cycles",
      hold: "2s",
      summary: "Improves spinal coordination and relieves stiffness in the lower back.",
      steps: [
        "Start on all fours with hands under shoulders and knees under hips.",
        "Cow: Inhale, drop your belly toward the floor, lift your chin and look up.",
        "Cat: Exhale, arch your back upward toward the ceiling, tucking your chin and tailbone.",
        "Alternate slowly and fluidly between the two positions."
      ],
      tip: "Move within a comfortable range of motion; do not force end-ranges.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 5,
      title: "Bird-Dog Stability",
      category: "Lower Back",
      target: "Multifidus, Gluteus, Core",
      difficulty: "Medium",
      sets: "3",
      reps: "10 per side",
      hold: "3s",
      summary: "Builds cross-body core stability and protects the lumbar spine.",
      steps: [
        "Begin on your hands and knees in a tabletop position.",
        "Simultaneously extend your right arm straight forward and left leg straight backward.",
        "Keep your hips square to the ground and your spine neutral.",
        "Hold for 3 seconds, return, and repeat on the opposite side."
      ],
      tip: "Keep your extended arm and leg parallel to the floor; do not over-arch your back.",
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 6,
      title: "Glute Bridges",
      category: "Lower Back",
      target: "Gluteus Maximus & Hamstrings",
      difficulty: "Medium",
      sets: "3",
      reps: "15",
      hold: "2s",
      summary: "Strengthens hip extensors to reduce burden on the lower back.",
      steps: [
        "Lie on your back with knees bent, feet flat on the floor, hip-width apart.",
        "Squeeze your glutes and press your heels down to lift your hips toward the ceiling.",
        "Form a straight line from your knees to your shoulders.",
        "Hold for 2 seconds, then slowly lower your hips back to the floor."
      ],
      tip: "Keep your abdominal muscles braced to avoid over-using your back muscles.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 7,
      title: "Straight Leg Raises",
      category: "Knee",
      target: "Quadriceps (VMO)",
      difficulty: "Easy",
      sets: "3",
      reps: "12 per leg",
      hold: "3s",
      summary: "Strengthens the front thigh muscles without compressing the knee joint.",
      steps: [
        "Lie flat on your back. Bend one knee to 90 degrees, foot flat on the floor.",
        "Keep the other leg straight, toes pointed upward toward the ceiling.",
        "Slowly lift the straight leg about 12 inches off the ground, keeping the knee locked.",
        "Hold for 3 seconds, then slowly lower back down."
      ],
      tip: "Keep your lower back flat on the floor throughout the entire movement.",
      image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      id: 8,
      title: "Clamshells",
      category: "Hip & Ankle",
      target: "Gluteus Medius",
      difficulty: "Easy",
      sets: "3",
      reps: "15 per side",
      hold: "1s",
      summary: "Stabilizes hips to prevent knee collapse and lower body misalignment.",
      steps: [
        "Lie on your side with hips stacked, knees bent to 90 degrees, and heels together.",
        "Keep your heels touching and slowly open your top knee as high as you can.",
        "Do not roll your hips backward as you raise your knee.",
        "Pause briefly, then slowly close your knee."
      ],
      tip: "Pretend your back is rested against a wall to prevent hip rotation.",
      image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&q=80&w=400&h=250"
    }
  ];

  const handleToggleExpand = (id) => {
    if (expandedExercise === id) {
      setExpandedExercise(null);
    } else {
      setExpandedExercise(id);
    }
  };

  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = activeCategory === 'All' || exercise.category === activeCategory;
    const matchesSearch = exercise.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          exercise.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          exercise.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="exercises" className="exercise-section">
      <div className="exercise-container">
        
        {/* Section Header */}
        <div className="section-header reveal-on-scroll reveal-slide-up">
          <span className="section-tagline">Rehab Library</span>
          <h2 className="section-title">Therapist-Guided Exercises</h2>
          <p style={{color: 'var(--text-secondary)', marginTop: '8px'}}>Filter by target muscle or search to find guided motions for recovery.</p>
          <div className="title-divider" style={{marginTop: '16px'}}></div>
        </div>

        {/* Filters Controls */}
        <div className="exercise-controls reveal-on-scroll reveal-slide-up">
          {/* Search Box */}
          <div className="search-box glass-panel">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search exercise or muscle..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Categories Tab Bar */}
          <div className="category-tabs">
            {categories.map((cat, idx) => (
              <button 
                key={idx}
                className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Exercises Grid */}
        <div className="exercises-grid">
          {filteredExercises.length > 0 ? (
            filteredExercises.map((ex) => (
              <div 
                className={`exercise-card glass-panel hover-lift ${expandedExercise === ex.id ? 'expanded' : ''}`} 
                key={ex.id}
              >
                {/* Header Info */}
                <div className="ex-card-main" onClick={() => handleToggleExpand(ex.id)}>
                  <div className="ex-image-container">
                    <img src={ex.image} alt={ex.title} className="ex-thumbnail" />
                    <span className="ex-category-tag">{ex.category}</span>
                  </div>
                  
                  <div className="ex-details">
                    <h4 className="ex-title">{ex.title}</h4>
                    <p className="ex-target"><strong>Target:</strong> {ex.target}</p>
                    
                    {/* Specs Row */}
                    <div className="ex-specs">
                      <span className="spec-badge">
                        <Flame size={12} className="spec-icon" />
                        {ex.difficulty}
                      </span>
                      <span className="spec-badge">
                        <RefreshCw size={12} className="spec-icon" />
                        {ex.sets} Sets x {ex.reps}
                      </span>
                      {ex.hold !== "None" && (
                        <span className="spec-badge">
                          Hold: {ex.hold}
                        </span>
                      )}
                    </div>

                    <p className="ex-summary">{ex.summary}</p>
                  </div>

                  <button className="expand-btn" aria-label="Show steps">
                    {expandedExercise === ex.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>

                {/* Expandable Step details */}
                {expandedExercise === ex.id && (
                  <div className="ex-card-steps-panel">
                    <div className="steps-divider"></div>
                    <div className="steps-content">
                      <div className="steps-col">
                        <h5>How to Perform:</h5>
                        <ol className="steps-list">
                          {ex.steps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="tip-col">
                        <div className="tip-box">
                          <strong>Therapist Tip:</strong>
                          <p>{ex.tip}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="no-results glass-panel">
              <p>No exercises found matching your filter criteria.</p>
              <button className="btn btn-secondary" onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}>
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
