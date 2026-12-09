import { Component } from 'react'

// If anything inside throws (a corrupt .glb, no GPU...), show the fallback instead of a blank page.
export default class SceneErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) {
    console.warn('3D scene problem, using fallback:', error)
    this.props.onError?.(error)
  }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
