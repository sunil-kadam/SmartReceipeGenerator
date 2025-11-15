# Smart Recipe Generator - Design Guidelines

## Design Approach

**Reference-Based Approach** drawing inspiration from leading recipe platforms: NYT Cooking's elegance, Tasty's bold visual presentation, and Yummly's smart filtering. Food applications demand appetizing visual hierarchy and seamless ingredient-to-recipe flow.

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, modern, excellent readability
**Accent Font**: Playfair Display - for recipe titles, adds warmth and sophistication

Hierarchy:
- Recipe Titles: Playfair Display, 2xl-4xl, font-semibold
- Section Headers: Inter, xl-2xl, font-semibold  
- Body Text: Inter, base-lg, font-normal, leading-relaxed
- Metadata (cook time, difficulty): Inter, sm, font-medium
- Nutritional Info: Inter, sm, font-normal, tabular-nums

## Layout System

**Spacing Primitives**: Tailwind units of 3, 4, 6, 8, 12 for consistency
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-20 (responsive)
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl for main content

## Core Components

### Hero Section
Full-width hero (h-[600px]) with appetizing food photography showing diverse, colorful ingredients. Overlay with search interface:
- Large heading: "Turn Your Ingredients Into Delicious Meals"
- Dual input options prominently displayed: photo upload card + text ingredient search
- Blurred background buttons for primary actions
- Trust indicator: "Join 50,000+ home cooks"

### Ingredient Input Interface
**Photo Upload Card**: Drag-and-drop zone with camera icon, dashed border, "Upload ingredient photo or click to browse"
**Text Input**: Multi-select searchable dropdown with ingredient suggestions, tag-based display of selected items with remove buttons

### Dietary Preference Selection
Pill-style toggle buttons in horizontal scroll container:
- Icons + labels (Heroicons for dietary icons)
- Active state with filled background
- Spacing: gap-3

### Recipe Cards (Grid Layout)
3-column grid (lg), 2-column (md), 1-column (sm)
Card structure:
- High-quality recipe image (aspect-ratio-4/3, object-cover)
- Title overlay with subtle gradient for readability
- Quick metadata bar: cook time icon + difficulty badge + dietary tags
- Hover state: subtle scale transform
- Star rating display (5-star system)
- "Save" heart icon (top-right absolute position)

### Recipe Detail View
Two-column layout (ingredient list + instructions):
- Left sidebar: Ingredient checklist with serving size adjuster at top
- Right column: Step-by-step instructions with numbered circles
- Nutritional information card: Grid of key metrics (calories, protein, carbs, fat)
- Action bar: Rating stars + Save button + Share button

### Filter Sidebar
Sticky positioning on desktop, collapsible drawer on mobile:
- Filter groups: Cooking Time, Difficulty, Dietary Restrictions
- Checkbox groups with counts
- Clear all filters button
- Apply button (mobile only)

### Saved Recipes Section
Masonry grid layout for visual variety
- Smaller card format than main recipe grid
- Quick access to favorites
- Remove from favorites interaction

## Navigation

Fixed header with:
- Logo/brand (left)
- Search bar (center, persistent)
- Navigation links: Discover, My Recipes, Saved
- User profile/avatar (right)
- Mobile: Hamburger menu with slide-out drawer

## Interactions & Micro-animations

Minimal, purposeful animations:
- Card hover: subtle lift (translateY: -4px, shadow-lg transition)
- Button states: background transitions only
- Image loading: skeleton screens with pulse
- Filter application: smooth height transitions
- Star rating: fill animation on hover/click

## Accessibility Standards

- Semantic HTML throughout
- ARIA labels for interactive elements
- Keyboard navigation for all inputs and filters
- Focus indicators with visible outline
- Alt text for all recipe images
- Color contrast minimum 4.5:1 for text

## Icons

**Heroicons** (via CDN) for all interface icons:
- Camera, clock, flame (difficulty), heart (save), star (rating)
- Filter, search, user, menu icons
- Dietary restriction icons

## Images Strategy

**Hero**: Full-width, vibrant ingredient spread or cooking scene
**Recipe Cards**: Must include appetizing food photography for each recipe
**Ingredient Detection**: Display uploaded ingredient photo with AI detection overlay
**Empty States**: Friendly illustrations for no results, no saved recipes

Image specifications:
- Recipe images: 800x600px minimum
- Hero: 1920x600px
- Lazy loading for all recipe images
- Blur-up loading placeholders

## Responsive Behavior

Desktop (lg+): Multi-column grids, persistent filter sidebar, two-column recipe detail
Tablet (md): Two-column grids, collapsible filters, single-column recipe detail  
Mobile (base): Single-column stacks, drawer navigation, bottom action bars for primary CTAs

## Form Design

Consistent input styling:
- Rounded corners (rounded-lg)
- Border with focus ring
- Label above input
- Helper text below (text-sm)
- Error states with red accent and icon
- Success states with green accent