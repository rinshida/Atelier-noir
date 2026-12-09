// The construction scroll progress, from 0 (empty site) to 1 (finished building).
// It is a plain object, not React state, so updating it 60 times a second never re-renders React.
// Phase 5's 3D scene will read this same value every frame.
export const constructionProgress = { value: 0 }
