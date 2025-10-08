# Modern Case Studies Component

A beautifully designed, fully animated case studies/portfolio showcase built with Next.js, React, and TypeScript. Features modern UI effects, smooth animations, and follows SOLID principles for maintainable, scalable code.

## Features

### Modern Visual Effects
- **Magnetic Cursor Effect** - Cards subtly follow mouse movement for engaging interactions
- **Glass Morphism** - Backdrop blur effects create depth and modern aesthetics
- **3D Transforms** - Smooth rotation and scale effects on hover
- **Animated Gradient Borders** - Dynamic color-shifting borders
- **Parallax Scrolling** - Smooth scroll-based animations (ready to use)
- **Staggered Animations** - Sequential reveal animations for visual hierarchy
- **Smooth Transitions** - Carefully tuned easing and timing for professional feel

### Carousel System
- **Auto-play** with configurable interval (default: 5 seconds)
- **Manual Navigation** via arrow buttons or pagination dots
- **Pause on Hover** - Auto-play pauses when user interacts
- **Smooth Transitions** - Fade and slide animations between projects
- **Responsive Controls** - Touch-friendly navigation on mobile devices

### Architecture
- **SOLID Principles** - Clean, maintainable, and testable code
- **Component Composition** - Reusable, modular components
- **Custom Hooks** - Separated business logic from UI
- **TypeScript** - Full type safety throughout
- **Accessibility** - ARIA labels and keyboard navigation support

## Installation

### Prerequisites
- Node.js 18+ 
- Next.js 14+ with App Router
- React 18+

### Setup

1. Copy all files to your Next.js project:
\`\`\`bash
/app/case-studies/page.tsx
/components/animated-background.tsx
/components/carousel-controls.tsx
/components/featured-project-card.tsx
/components/section-header.tsx
/components/side-project-card.tsx
/hooks/use-carousel-animation.ts
/hooks/use-magnetic-effect.ts
/hooks/use-parallax-scroll.ts
\`\`\`

2. Ensure you have the required dependencies:
\`\`\`bash
npm install framer-motion lucide-react
\`\`\`

3. Make sure Tailwind CSS is configured with the required utilities in your `globals.css`:
\`\`\`css
@import 'tailwindcss';
\`\`\`

## Usage

### Basic Implementation

Navigate to `/case-studies` to see the component in action. The page displays:
- 1 featured project (large card with full details)
- 2 side projects (smaller preview cards)
- Carousel controls (arrows and pagination dots)

### Customizing Projects

Edit the `projects` array in `app/case-studies/page.tsx`:

\`\`\`tsx
const projects = [
  {
    title: "Your Project Name",
    description: "Project description",
    image: "/path/to/image.jpg",
    tags: ["React", "Next.js", "TypeScript"],
    link: "https://your-project.com",
    gradient: "from-blue-500 to-purple-600"
  },
  // Add more projects...
]
\`\`\`

### Adjusting Animation Timing

Modify the carousel hook in `hooks/use-carousel-animation.ts`:

\`\`\`tsx
const carousel = useCarouselAnimation({
  totalItems: projects.length,
  autoPlayInterval: 5000, // Change interval (milliseconds)
  transitionDuration: 800  // Change transition speed
})
\`\`\`

### Customizing Colors

Update gradient colors in project data or modify the default gradients in the component files:

\`\`\`tsx
// In featured-project-card.tsx or side-project-card.tsx
className={`bg-gradient-to-br ${project.gradient}`}
\`\`\`

## Component Structure

### Core Components

**`page.tsx`** - Main container that orchestrates all components
- Manages project data
- Controls carousel state
- Handles layout and composition

**`featured-project-card.tsx`** - Large featured project display
- Magnetic cursor effect
- 3D hover transforms
- Animated gradient border
- Full project details

**`side-project-card.tsx`** - Smaller project preview cards
- Glass morphism effect
- Hover animations
- Quick preview information

**`carousel-controls.tsx`** - Navigation interface
- Arrow buttons
- Pagination dots
- Auto-play indicators

**`section-header.tsx`** - Reusable section title component
- Animated entrance
- Consistent typography

**`animated-background.tsx`** - Decorative background effects
- Gradient orbs
- Blur effects

### Custom Hooks

**`use-carousel-animation.ts`** - Carousel logic
- Auto-play management
- Navigation controls
- Transition states

**`use-magnetic-effect.ts`** - Mouse-following effect
- Calculates card position based on cursor
- Smooth spring animations

**`use-parallax-scroll.ts`** - Scroll-based animations
- Tracks scroll position
- Returns progress values for animations

## SOLID Principles Applied

### Single Responsibility Principle
Each component and hook has one clear purpose:
- `FeaturedProjectCard` only renders featured projects
- `useCarouselAnimation` only manages carousel state
- `CarouselControls` only handles navigation UI

### Open/Closed Principle
Components are open for extension through props but closed for modification:
\`\`\`tsx
<FeaturedProjectCard 
  project={project} 
  isActive={true}
  // Easy to extend with new props
/>
\`\`\`

### Liskov Substitution Principle
All card components follow the same interface pattern and can be used interchangeably where appropriate.

### Interface Segregation Principle
Hooks and components only expose what they need:
\`\`\`tsx
// useCarouselAnimation only returns necessary controls
const { currentIndex, next, previous, goTo, isTransitioning } = useCarouselAnimation(...)
\`\`\`

### Dependency Inversion Principle
Components depend on abstractions (props/hooks) not concrete implementations, making them easy to test and modify.

## Customization Guide

### Adding New Effects

1. Create a new hook in `/hooks`:
\`\`\`tsx
export function useYourEffect() {
  // Your effect logic
  return { /* exposed values */ }
}
\`\`\`

2. Import and use in components:
\`\`\`tsx
const effect = useYourEffect()
\`\`\`

### Changing Layout

Modify the grid structure in `page.tsx`:
\`\`\`tsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Adjust columns and gaps */}
</div>
\`\`\`

### Styling Modifications

All components use Tailwind CSS classes. Update classes directly in component files or extract to a theme configuration.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- Uses `framer-motion` for GPU-accelerated animations
- Implements `will-change` CSS property for smooth transforms
- Lazy loads images with Next.js Image component (if implemented)
- Debounced mouse tracking for magnetic effects

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support (arrow keys, tab)
- Focus indicators on controls
- Semantic HTML structure
- Screen reader friendly

## License

MIT License - Feel free to use in your projects!

## Credits

Built with modern web technologies and best practices for creating engaging, performant user interfaces.
