
export interface Scene {
  id: string;
  title: string;
  subtitle?: string;
  trigger: number; // 0 to 1 scale of scroll
  imagePrompt: string;
  narrative: string;
  dialogue?: {
    speaker: string;
    text: string;
  };
  parallaxItems: {
    type: 'truffle' | 'spice' | 'pasta' | 'coin';
    speed: number;
    position: { x: number; y: number };
  }[];
}

export interface AppState {
  currentScroll: number;
  activeSceneIndex: number;
  isImageLoading: boolean;
  generatedImages: Record<string, string>;
}
