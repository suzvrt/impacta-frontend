import type { Meta, StoryObj } from '@storybook/react';
import { designSystem } from '../../styles/components';

// Create a Button component using design system tokens
const Button = ({ variant = 'primary', size = 'default', children, ...props }: {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'success' | 'warning' | 'danger' | 'accent';
  size?: 'small' | 'default' | 'large';
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}) => {
  const variantClasses = {
    primary: designSystem.button.primary,
    secondary: designSystem.button.secondary,
    tertiary: designSystem.button.tertiary,
    ghost: designSystem.button.ghost,
    success: designSystem.button.success,
    warning: designSystem.button.warning,
    danger: designSystem.button.danger,
    accent: designSystem.button.accent,
  };

  const sizeClasses = {
    small: designSystem.button.small,
    default: '',
    large: designSystem.button.large,
  };

  return (
    <button
      className={`${variantClasses[variant]} ${sizeClasses[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

const meta: Meta<typeof Button> = {
  title: 'Design System/Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Button component is a foundational interactive element in the Impacta Brasil design system. 
It provides consistent styling, accessibility features, and multiple variants for different use cases.

## Features
- **8 semantic variants** for different actions and states
- **3 size options** including touch-optimized large buttons
- **Accessibility compliance** with WCAG 2.1 AA standards
- **Hover and focus states** with smooth transitions
- **Disabled state** with proper visual and accessibility feedback

## Usage Guidelines
- Use **Primary** for the main action on a page
- Use **Secondary** for supporting actions
- Use **Tertiary** for less important actions
- Use **Ghost** for subtle actions like "Cancel"
- Use semantic variants (**Success**, **Warning**, **Danger**) for status-specific actions
- Use **Large** size for touch-optimized mobile interfaces
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'ghost', 'success', 'warning', 'danger', 'accent'],
      description: 'Visual variant of the button',
    },
    size: {
      control: 'select',
      options: ['small', 'default', 'large'],
      description: 'Size of the button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    children: {
      control: 'text',
      description: 'Button content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: 'Button',
  },
};

// All variants
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary Button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    children: 'Tertiary Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost Button',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Success Button',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Warning Button',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Danger Button',
  },
};

export const Accent: Story = {
  args: {
    variant: 'accent',
    children: 'Accent Button',
  },
};

// Size variants
export const Small: Story = {
  args: {
    size: 'small',
    children: 'Small Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    children: 'Large Button',
  },
};

// States
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    children: 'Click me!',
    onClick: () => alert('Button clicked!'),
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="accent">Accent</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All button variants displayed together for comparison.',
      },
    },
  },
};

// All sizes showcase
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="small">Small</Button>
      <Button size="default">Default</Button>
      <Button size="large">Large</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All button sizes displayed together. Large buttons are optimized for touch interfaces.',
      },
    },
  },
};

// Button groups
export const ButtonGroups: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Primary Action Group</h3>
        <div className="flex gap-3">
          <Button variant="primary">Save Changes</Button>
          <Button variant="secondary">Cancel</Button>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Destructive Action Group</h3>
        <div className="flex gap-3">
          <Button variant="danger">Delete</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Status Action Group</h3>
        <div className="flex gap-3">
          <Button variant="success">Approve</Button>
          <Button variant="warning">Review</Button>
          <Button variant="danger">Reject</Button>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Common button grouping patterns used throughout the Impacta Brasil platform.',
      },
    },
  },
};

// Loading states
export const LoadingStates: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Loading Button</h3>
        <Button variant="primary" disabled>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            Loading...
          </div>
        </Button>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Success State</h3>
        <Button variant="success">
          <div className="flex items-center gap-2">
            <span>✓</span>
            Completed
          </div>
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Button states for loading and completion feedback.',
      },
    },
  },
};

// Accessibility example
export const Accessibility: Story = {
  render: () => (
    <div className="space-y-4">
      <Button aria-label="Save document">
        💾 Save
      </Button>
      <Button aria-label="Delete item" aria-describedby="delete-help" variant="danger">
        🗑️ Delete
      </Button>
      <p id="delete-help" className="text-sm text-gray-600">
        This action cannot be undone
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Buttons with proper ARIA labels and descriptions for screen readers.',
      },
    },
  },
}; 