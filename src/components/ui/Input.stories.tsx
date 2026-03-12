import type { Meta, StoryObj } from '@storybook/react';
import { designSystem } from '../../styles/components';

// Create an Input component using design system tokens
const Input = ({ 
  variant = 'default', 
  size = 'default', 
  label,
  error,
  success,
  helperText,
  ...props 
}: {
  variant?: 'default' | 'success' | 'error' | 'dark';
  size?: 'default' | 'large';
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const variantClasses = {
    default: designSystem.input.base,
    success: designSystem.input.success,
    error: designSystem.input.error,
    dark: designSystem.input.dark,
  };

  const sizeClasses = {
    default: '',
    large: designSystem.input.large,
  };

  const inputClasses = `${variantClasses[variant]} ${sizeClasses[size]}`;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        className={inputClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600 mt-1">{error}</p>
      )}
      {success && (
        <p className="text-sm text-green-600 mt-1">{success}</p>
      )}
      {helperText && !error && !success && (
        <p className="text-sm text-gray-600 mt-1">{helperText}</p>
      )}
    </div>
  );
};

const meta: Meta<typeof Input> = {
  title: 'Design System/Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Input component provides consistent form field styling across the Impacta Brasil platform. 
It supports multiple states for validation feedback and accessibility.

## Features
- **4 variants** including success, error, and dark theme states
- **2 size options** including large for touch-optimized interfaces
- **Validation states** with proper color coding and messaging
- **Accessibility compliance** with proper labels and ARIA attributes
- **Focus states** with smooth transitions and clear visual feedback

## Usage Guidelines
- Always provide a **label** for accessibility
- Use **success** state to confirm valid input
- Use **error** state with descriptive error messages
- Use **large** size for important or touch-optimized forms
- Provide **helper text** for complex input requirements
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'error', 'dark'],
      description: 'Visual variant of the input',
    },
    size: {
      control: 'select',
      options: ['default', 'large'],
      description: 'Size of the input',
    },
    label: {
      control: 'text',
      description: 'Label for the input field',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    success: {
      control: 'text',
      description: 'Success message to display',
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
      description: 'HTML input type',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    placeholder: 'Enter text here...',
  },
};

// With label
export const WithLabel: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'Enter your full name',
  },
};

// Input variants
export const Success: Story = {
  args: {
    variant: 'success',
    label: 'Email Address',
    placeholder: 'your@email.com',
    value: 'user@example.com',
    success: 'Email address is valid',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    label: 'Email Address',
    placeholder: 'your@email.com',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
  },
};

export const Dark: Story = {
  args: {
    variant: 'dark',
    label: 'Search',
    placeholder: 'Search projects...',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// Size variants
export const Large: Story = {
  args: {
    size: 'large',
    label: 'Project Title',
    placeholder: 'Enter project title',
  },
};

// States
export const Disabled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Cannot be changed',
    value: 'john_doe',
    disabled: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    helperText: 'Must be at least 8 characters with uppercase, lowercase, and numbers',
  },
};

// Input types
export const EmailInput: Story = {
  args: {
    type: 'email',
    label: 'Email Address',
    placeholder: 'your@email.com',
  },
};

export const PasswordInput: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: '••••••••',
  },
};

export const NumberInput: Story = {
  args: {
    type: 'number',
    label: 'Investment Amount',
    placeholder: '0',
  },
};

// Form examples
export const FormExample: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <Input
        label="First Name"
        placeholder="Enter your first name"
        helperText="As it appears on your official documents"
      />
      <Input
        label="Email Address"
        type="email"
        placeholder="your@email.com"
        variant="success"
        value="user@example.com"
        success="Email address is valid"
      />
      <Input
        label="Phone Number"
        type="tel"
        placeholder="+55 (11) 99999-9999"
        variant="error"
        value="invalid-phone"
        error="Please enter a valid phone number"
      />
      <Input
        label="Investment Amount"
        type="number"
        placeholder="0"
        size="large"
        helperText="Minimum investment is R$ 1,000"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complete form example showing various input states and validation.',
      },
    },
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <div>
        <h3 className="text-lg font-semibold mb-3">Default State</h3>
        <Input
          label="Default Input"
          placeholder="Enter text here..."
        />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Success State</h3>
        <Input
          variant="success"
          label="Valid Email"
          value="user@example.com"
          success="Email address is valid"
        />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Error State</h3>
        <Input
          variant="error"
          label="Invalid Email"
          value="invalid-email"
          error="Please enter a valid email address"
        />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Disabled State</h3>
        <Input
          label="Disabled Input"
          value="Cannot be changed"
          disabled
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All input variants displayed together for comparison.',
      },
    },
  },
};

// Size comparison
export const SizeComparison: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <div>
        <h3 className="text-lg font-semibold mb-3">Default Size</h3>
        <Input
          label="Default Input"
          placeholder="Default size input"
        />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">Large Size</h3>
        <Input
          size="large"
          label="Large Input"
          placeholder="Large size input (touch-optimized)"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Size comparison showing default and large inputs. Large inputs are optimized for touch interfaces.',
      },
    },
  },
};

// Accessibility example
export const Accessibility: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        aria-describedby="name-help"
        helperText="This will be displayed on your profile"
      />
      
      <Input
        label="Email Address"
        type="email"
        placeholder="your@email.com"
        aria-describedby="email-help"
        helperText="We'll use this to send you important updates"
      />
      
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        aria-describedby="password-help"
        helperText="Must be at least 8 characters"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Inputs with proper ARIA attributes and labels for screen readers.',
      },
    },
  },
};

// Textarea component for comparison
const Textarea = ({ label, error, success, helperText, ...props }: {
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        className={designSystem.input.base}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600 mt-1">{error}</p>
      )}
      {success && (
        <p className="text-sm text-green-600 mt-1">{success}</p>
      )}
      {helperText && !error && !success && (
        <p className="text-sm text-gray-600 mt-1">{helperText}</p>
      )}
    </div>
  );
};

// Textarea story
export const TextareaExample: Story = {
  render: () => (
    <div className="space-y-6 w-96">
      <Textarea
        label="Project Description"
        placeholder="Describe your project goals and impact..."
        rows={4}
        helperText="Be as detailed as possible to help investors understand your vision"
      />
      
      <Textarea
        label="Feedback"
        placeholder="Share your thoughts..."
        rows={3}
        value="This is great feedback!"
        success="Thank you for your feedback!"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Textarea inputs using the same design system styles as regular inputs.',
      },
    },
  },
}; 