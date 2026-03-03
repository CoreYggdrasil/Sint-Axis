export type EmotionalState =
  | "calm"
  | "restless"
  | "drained"
  | "focused"
  | "energized"

export type TechnicalState =
  | "clear"
  | "fragmented"
  | "blocked"
  | "learning"

export type InspirationalState =
  | "strong"
  | "stable"
  | "blurry"
  | "doubt"

export class SessionContext {
  constructor(
    public emotion: EmotionalState,
    public technical: TechnicalState,
    public inspiration: InspirationalState
  ) {}
}