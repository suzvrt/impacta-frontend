import type { Meta, StoryObj } from '@storybook/react';
import { designSystem } from '../../styles/components';

// Create a Card component using design system tokens
const Card = ({ 
  variant = 'base', 
  children, 
  className = '',
  ...props 
}: {
  variant?: 'base' | 'elevated' | 'interactive' | 'hero' | 'stats' | 'feature';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  // Update the cardVariants object to include all variants
  const cardVariants = {
    base: designSystem.card.variants.default, // Map base to default
    default: designSystem.card.variants.default,
    elevated: designSystem.card.elevated,
    interactive: designSystem.card.interactive,
    hero: designSystem.card.variants.hero,
    stats: designSystem.card.variants.stats,
    feature: designSystem.card.variants.feature,
  };

  return (
    <div
      className={`${cardVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Badge component for cards
const Badge = ({ variant = 'primary', children }: {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}) => {
  const variantClasses = {
    primary: designSystem.badge.primary,
    secondary: designSystem.badge.secondary,
    success: designSystem.badge.success,
    warning: designSystem.badge.warning,
    error: designSystem.badge.error,
    info: designSystem.badge.info,
  };

  return (
    <span className={variantClasses[variant]}>
      {children}
    </span>
  );
};

const meta: Meta<typeof Card> = {
  title: 'Design System/Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Card component provides flexible content containers with consistent styling across the Impacta Brasil platform. 
Cards are used to group related information and actions in a visually distinct way.

## Features
- **6 variants** for different use cases and visual hierarchy
- **Consistent spacing** and typography integration
- **Interactive states** with hover and focus effects
- **Accessibility support** with proper semantic markup
- **Responsive design** that adapts to different screen sizes

## Usage Guidelines
- Use **Base** for standard content containers
- Use **Elevated** for important or featured content
- Use **Interactive** for clickable cards with hover effects
- Use **Hero** for prominent banner-style content
- Use **Stats** for displaying metrics and numbers
- Use **Feature** for highlighting key features or benefits
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['base', 'elevated', 'interactive', 'hero', 'stats', 'feature'],
      description: 'Visual variant of the card',
    },
    children: {
      control: 'text',
      description: 'Card content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: (
      <div>
        <h3 className={designSystem.heading.h3}>Card Title</h3>
        <p className={designSystem.heading.body}>
          This is a basic card with some content. Cards are flexible containers that can hold various types of content.
        </p>
      </div>
    ),
  },
};

// All variants
export const Base: Story = {
  args: {
    variant: 'base',
    children: (
      <div>
        <h3 className={designSystem.heading.h3}>Base Card</h3>
        <p className={designSystem.heading.body}>
          The base card provides a clean, minimal container with subtle borders and padding.
        </p>
      </div>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <div>
        <h3 className={designSystem.heading.h3}>Elevated Card</h3>
        <p className={designSystem.heading.body}>
          Elevated cards have enhanced shadows and visual depth, perfect for important content.
        </p>
      </div>
    ),
  },
};

export const Interactive: Story = {
  args: {
    variant: 'interactive',
    children: (
      <div>
        <h3 className={designSystem.heading.h3}>Interactive Card</h3>
        <p className={designSystem.heading.body}>
          Interactive cards have hover and focus states, indicating they can be clicked.
        </p>
      </div>
    ),
    onClick: () => alert('Card clicked!'),
  },
};

export const Hero: Story = {
  args: {
    variant: 'hero',
    children: (
      <div className="text-center">
        <h2 className={designSystem.heading.h2}>Hero Card</h2>
        <p className={designSystem.heading.subtitle}>
          Hero cards are designed for prominent, banner-style content with enhanced visual impact.
        </p>
        <button className={designSystem.button.primary}>Get Started</button>
      </div>
    ),
  },
};

export const Stats: Story = {
  args: {
    variant: 'stats',
    children: (
      <div className="text-center">
        <div className="text-3xl font-bold text-impacta-500 mb-2">1,234</div>
        <div className="text-sm text-gray-600">Active Projects</div>
      </div>
    ),
  },
};

export const Feature: Story = {
  args: {
    variant: 'feature',
    children: (
      <div>
        <div className="text-4xl mb-4">🎯</div>
        <h3 className={designSystem.heading.h3}>Feature Title</h3>
        <p className={designSystem.heading.body}>
          Feature cards highlight key benefits or capabilities with enhanced visual styling.
        </p>
      </div>
    ),
  },
};

// Card content examples
export const ProjectCard: Story = {
  render: () => (
    <Card variant="interactive" className="max-w-md">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-impacta-500 rounded-lg flex items-center justify-center text-white font-bold">
          ÉD
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className={designSystem.heading.h3}>Clean Water Initiative</h3>
            <Badge variant="success">Active</Badge>
          </div>
          <p className={designSystem.heading.body}>
            Providing clean water access to rural communities through sustainable infrastructure projects.
          </p>
          <div className="flex items-center justify-between mt-4">
            <div className="flex space-x-2">
              <Badge variant="info">SDG 6</Badge>
              <Badge variant="info">Health</Badge>
            </div>
            <span className="text-sm text-gray-600">R$ 150,000</span>
          </div>
        </div>
      </div>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of a project card showing how to structure content within a card.',
      },
    },
  },
};

export const DashboardCard: Story = {
  render: () => (
    <Card variant="elevated" className="max-w-sm">
      <div className="text-center">
        <div className="text-4xl font-bold text-impacta-500 mb-2">R$ 2.5M</div>
        <div className="text-sm text-gray-600 mb-4">Total Investment</div>
        <div className="flex justify-center space-x-4 text-sm">
          <div>
            <div className="font-semibold">↗ 15.3%</div>
            <div className="text-gray-600">This month</div>
          </div>
          <div>
            <div className="font-semibold">47</div>
            <div className="text-gray-600">Projects</div>
          </div>
        </div>
      </div>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of a dashboard metrics card with statistics and trends.',
      },
    },
  },
};

export const ProfileCard: Story = {
  render: () => (
    <Card variant="base" className="max-w-md">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-impacta-500 to-cyan-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
          JD
        </div>
        <div className="flex-1">
          <h3 className={designSystem.heading.h3}>João da Silva</h3>
          <p className="text-sm text-gray-600">Impact Investor</p>
          <div className="flex items-center space-x-4 mt-2">
            <span className="text-sm">📍 São Paulo, BR</span>
            <Badge variant="primary">Verified</Badge>
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <div>
            <div className="font-semibold">23</div>
            <div className="text-gray-600">Investments</div>
          </div>
          <div>
            <div className="font-semibold">R$ 500K</div>
            <div className="text-gray-600">Invested</div>
          </div>
          <div>
            <div className="font-semibold">4.8</div>
            <div className="text-gray-600">Rating</div>
          </div>
        </div>
      </div>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of a user profile card with avatar and statistics.',
      },
    },
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      <Card variant="base">
        <h3 className={designSystem.heading.h4}>Base Card</h3>
        <p className="text-sm text-gray-600">Clean and minimal styling</p>
      </Card>
      
      <Card variant="elevated">
        <h3 className={designSystem.heading.h4}>Elevated Card</h3>
        <p className="text-sm text-gray-600">Enhanced shadows and depth</p>
      </Card>
      
      <Card variant="interactive">
        <h3 className={designSystem.heading.h4}>Interactive Card</h3>
        <p className="text-sm text-gray-600">Hover and focus states</p>
      </Card>
      
      <Card variant="hero">
        <h3 className={designSystem.heading.h4}>Hero Card</h3>
        <p className="text-sm text-gray-600">Prominent banner style</p>
      </Card>
      
      <Card variant="stats">
        <div className="text-center">
          <div className="text-2xl font-bold text-impacta-500">123</div>
          <div className="text-sm text-gray-600">Stats Card</div>
        </div>
      </Card>
      
      <Card variant="feature">
        <div className="text-center">
          <div className="text-2xl mb-2">✨</div>
          <h3 className={designSystem.heading.h4}>Feature Card</h3>
          <p className="text-sm text-gray-600">Highlighted features</p>
        </div>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All card variants displayed together for comparison.',
      },
    },
  },
};

// Card grid layouts
export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      {Array.from({ length: 6 }, (_, i) => (
        <Card key={i} variant="interactive">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-impacta-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              {i + 1}
            </div>
            <h3 className={designSystem.heading.h4}>Project {i + 1}</h3>
          </div>
          <p className={designSystem.heading.body}>
            This is a sample project card showing how cards work in a grid layout.
          </p>
          <div className="flex items-center justify-between mt-4">
            <Badge variant="success">Active</Badge>
            <span className="text-sm text-gray-600">R$ {(i + 1) * 50}K</span>
          </div>
        </Card>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Cards arranged in a responsive grid layout.',
      },
    },
  },
};

// Card with actions
export const CardWithActions: Story = {
  render: () => (
    <Card variant="base" className="max-w-md">
      <div className="mb-4">
        <h3 className={designSystem.heading.h3}>Solar Energy Project</h3>
        <p className={designSystem.heading.body}>
          Installing solar panels in rural schools to provide clean energy and reduce costs.
        </p>
      </div>
      
      <div className="flex items-center space-x-2 mb-4">
        <Badge variant="info">SDG 7</Badge>
        <Badge variant="info">Education</Badge>
        <Badge variant="success">Funded</Badge>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <strong>R$ 85,000</strong> raised
        </div>
        <div className="flex space-x-2">
          <button className={designSystem.button.ghost}>Share</button>
          <button className={designSystem.button.primary}>Invest</button>
        </div>
      </div>
    </Card>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Card with action buttons and structured content layout.',
      },
    },
  },
};

// Accessibility example
export const Accessibility: Story = {
  render: () => (
    <div className="space-y-6">
      <Card 
        variant="interactive" 
        className="max-w-md"
      >
        <h3 className={designSystem.heading.h3}>Clean Water Initiative</h3>
        <p className={designSystem.heading.body}>
          Accessible card with proper ARIA labels and keyboard navigation support.
        </p>
        <div className="mt-4">
          <Badge variant="success">Active</Badge>
        </div>
      </Card>
      
      <Card variant="base" className="max-w-md">
        <h3 className={designSystem.heading.h3} id="stats-heading">
          Investment Statistics
        </h3>
        <div 
          className="mt-4 space-y-2" 
          role="region" 
          aria-labelledby="stats-heading"
        >
          <div className="flex justify-between">
            <span>Total Investment:</span>
            <span aria-label="150 thousand reais">R$ 150,000</span>
          </div>
          <div className="flex justify-between">
            <span>Projects Funded:</span>
            <span>23</span>
          </div>
        </div>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Cards with proper ARIA labels and accessibility features.',
      },
    },
  },
}; 