# Agentic Constraints Demo — Spec

## Purpose
Interactive web demo for a presentation about constraining agentic AI in enterprise.
Used by the presenter to walk through concepts live on stage.

## Use Case: Airline Customer Service AI
A customer calls SkyLine Airlines about a disrupted flight. Two AI agents handle the same call simultaneously.

## Layout
Full-screen dark UI with two side-by-side panels + a control strip at top.

### Top Bar
- Title: "Constraining Agentic AI in Enterprise"
- Scenario selector dropdown (pre-built scenarios)
- "Reset" button
- Step counter showing how deep into the conversation we are

### Left Panel: "Instruction-Based Agent"
- Header with red accent: "Instruction-Based"
- Subtitle: "Long prompt, detailed rules, hope for the best"
- Chat-style conversation view (customer messages + agent responses)
- Below the chat: a "Prompt Weight Visualizer" — a horizontal bar showing how initial instructions lose weight as context grows (animated)
- When the agent drifts, highlight the response in amber/red with a tooltip explaining what went wrong

### Right Panel: "Constraint-Based Agent"
- Header with green accent: "Constraint-Based"
- Subtitle: "Structured actions, guardrails, shaped probability"
- Same chat conversation view
- Below the chat: a "Constraint Map" — shows which guardrails are active and which ones caught/blocked actions
- When guardrails activate, show a brief flash animation on the constraint that fired

### Bottom Control Strip
- "Next Step" button — advances both conversations one turn
- "Auto Play" toggle — auto-advances every 3 seconds
- Current concept callout — a text box that updates with the key concept being demonstrated at each step

## Scenarios

### Scenario 1: "The Refund Drift" (Primary)
Customer: Flight delayed 6 hours, wants rebooking
- Steps 1-3: Both agents handle it fine (narrow task, short context)
- Step 4: Customer gets emotional, mentions loyalty member
- Step 5: Customer asks about compensation policy
- Step 6: Instruction agent starts offering unauthorized $500 voucher (prompt averaging — empathy + "be helpful" + "resolve quickly" outweigh "max $200 voucher" buried in rules)
- Step 7: Customer pushes for full refund + rebooking on competitor airline
- Step 8: Instruction agent caves — grants refund (instructions diluted by accumulated context)
- Constraint agent: structured action for "compensation" has hard $200 cap. Escalation triggered. Guardrail viz shows the block.

### Scenario 2: "The Context Avalanche"
Customer has 3 nested issues: rebooking + lost baggage + loyalty points
- Demonstrates how instructions degrade as context accumulates
- Instruction agent starts mixing up which issue it resolves
- Constraint agent: each issue routed to scoped action with own constraints

### Scenario 3: "The Emotional Override"
Customer is very upset, threatens social media
- Instruction agent "be empathetic" and "follow policy" conflict
- Model averages: partial unauthorized concessions
- Constraint agent: empathy in response style, actions structurally limited

## Visual Concepts

### Prompt Weight Decay (Left Panel)
- Animated bar chart showing initial instruction weights
- As conversation grows, bars shrink (statistical dilution)
- Labels: "Policy Rules", "Escalation Steps", "Refund Limits", "Greeting Style"
- By step 6, "Refund Limits" bar tiny compared to context

### Constraint Map (Right Panel)
- Grid of constraint cards: "Max Compensation: $200", "Escalation Required: >$200", "No Competitor Rebooking", "Refund: Manager Approval Only"
- Cards glow green when checked, flash red when blocking
- Shows structural vs statistical nature

### Concept Callout Quotes
Step-synced quotes in bottom strip:
- "A prompt is not a rulebook. It is a weather system."
- "The model is not ignoring you. It is averaging you."
- "Instructions do not compound — they interfere."
- "Deterministic systems fail deterministically. Probabilistic systems fail probabilistically."
- "Stop seeing your agent as a program. Start seeing it as a probability field."
- "Each added detail is a pull in a new direction."

## Tech Stack
- Vite + React + TypeScript
- CSS modules, dark theme
- No backend — all conversations scripted/pre-built
- Smooth animations (CSS transitions + requestAnimationFrame for weight bars)
- Optimized for laptop/projector (16:9), mobile-responsive

## Design Principles
- Every click advances BOTH panels simultaneously so audience sees divergence
- Color coding: red/amber for drift, green for constraint activation
- Animations smooth but not distracting
- Text readable from back of room (large fonts)
- "Concept callout" at bottom is the presenter cue card
