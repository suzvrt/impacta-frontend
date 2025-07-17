/**
 * ESLint rule: prefer-design-system
 * 
 * Promotes using design system components instead of custom implementations.
 * This rule checks for:
 * - HTML elements that should use design system components (button, input, etc.)
 * - Common className patterns that indicate component usage
 * - Missing design system imports when components are used
 * - Inconsistent component usage
 */

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Prefer design system components over custom implementations',
      category: 'Best Practices',
      recommended: true,
    },
    fixable: null,
    schema: [
      {
        type: 'object',
        properties: {
          enforceComponents: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of HTML elements that should use design system components'
          },
          allowedExceptions: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of className patterns that are allowed exceptions'
          },
          strictMode: {
            type: 'boolean',
            description: 'Enable strict mode for more aggressive checking'
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      preferButton: 'Use design system <Button> component instead of <button>. Import from "../ui/Button" or use designSystem.button styles.',
      preferInput: 'Use design system <Input> component instead of <input>. Import from "../ui/Input" or use designSystem.input styles.',
      preferCard: 'Use design system <Card> component instead of custom div with card classes. Import from "../ui/Card".',
      preferModal: 'Use design system <Modal> component instead of custom modal implementation. Import from "../ui/Modal".',
      preferAlert: 'Use design system <Alert> component instead of custom alert implementation. Import from "../ui/Alert".',
      preferBadge: 'Use design system <Badge> component instead of custom badge implementation. Import from "../ui/Badge".',
      preferForm: 'Use design system form components instead of custom form styling. Use designSystem.form styles.',
      preferTable: 'Use design system <Table> component instead of custom table styling. Import from "../ui/Table".',
      componentPatternDetected: 'Component pattern "{{pattern}}" detected. Consider using corresponding design system component.',
      missingComponentImport: 'Design system component "{{component}}" used but not imported. Add import from "../ui/{{component}}".',
      inconsistentComponentUsage: 'Inconsistent component usage. Mix of design system and custom implementations detected for {{element}}.',
      componentNotInDesignSystem: 'Component "{{component}}" not found in design system. Consider adding to design system or using existing component.'
    }
  },

  create(context) {
    const options = context.options[0] || {};
    const enforceComponents = options.enforceComponents || [
      'button', 'input', 'textarea', 'select', 'form', 'table', 'th', 'td', 'tr'
    ];
    const allowedExceptions = options.allowedExceptions || [
      'sr-only', 'visually-hidden', 'absolute', 'relative', 'fixed', 'static'
    ];
    const strictMode = options.strictMode || false;

    // Track imports and component usage
    const designSystemImports = new Set();
    const componentImports = new Set();
    const htmlElementUsage = new Map();
    const componentPatterns = new Map();

    // Design system component patterns
    const componentPatternDetectors = {
      button: [
        /btn\b/,
        /button\b/,
        /\bprimary\b.*\bsecondary\b/,
        /\bclick\b.*\bhandler\b/
      ],
      card: [
        /card\b/,
        /\bshadow\b.*\brounded\b/,
        /\bborder\b.*\bpadding\b/
      ],
      modal: [
        /modal\b/,
        /\boverlay\b/,
        /\bbackdrop\b/,
        /\bfixed\b.*\binset\b/
      ],
      alert: [
        /alert\b/,
        /\bnotification\b/,
        /\btoast\b/,
        /\bsuccess\b.*\berror\b/
      ],
      badge: [
        /badge\b/,
        /\btag\b/,
        /\blabel\b.*\bsmall\b/
      ],
      form: [
        /form\b/,
        /\bfield\b/,
        /\blabel\b.*\binput\b/
      ],
      table: [
        /table\b/,
        /\bthead\b.*\btbody\b/,
        /\bgrid\b.*\brows\b/
      ]
    };

    // Available design system components
    const designSystemComponents = new Set([
      'Button', 'Input', 'Card', 'Modal', 'Alert', 'Badge', 'Table', 'Form'
    ]);

    function isExceptionAllowed(className) {
      return allowedExceptions.some(exception => className.includes(exception));
    }

    function detectComponentPattern(className) {
      if (!className || typeof className !== 'string') return null;

      for (const [component, patterns] of Object.entries(componentPatternDetectors)) {
        if (patterns.some(pattern => pattern.test(className))) {
          return component;
        }
      }
      return null;
    }

    function getRecommendedComponent(elementName, className) {
      const elementComponentMap = {
        button: 'Button',
        input: 'Input',
        textarea: 'Input',
        select: 'Select',
        form: 'Form',
        table: 'Table',
        th: 'Table',
        td: 'Table',
        tr: 'Table'
      };

      // Check element mapping first
      if (elementComponentMap[elementName]) {
        return elementComponentMap[elementName];
      }

      // Check className patterns
      const detectedPattern = detectComponentPattern(className);
      if (detectedPattern) {
        const componentName = detectedPattern.charAt(0).toUpperCase() + detectedPattern.slice(1);
        return componentName;
      }

      return null;
    }

    function getMessageId(elementName, className) {
      const messageMap = {
        button: 'preferButton',
        input: 'preferInput',
        textarea: 'preferInput',
        select: 'preferInput',
        form: 'preferForm',
        table: 'preferTable',
        th: 'preferTable',
        td: 'preferTable',
        tr: 'preferTable'
      };

      if (messageMap[elementName]) {
        return messageMap[elementName];
      }

      const detectedPattern = detectComponentPattern(className);
      if (detectedPattern) {
        const messageIdMap = {
          card: 'preferCard',
          modal: 'preferModal',
          alert: 'preferAlert',
          badge: 'preferBadge'
        };
        return messageIdMap[detectedPattern] || 'componentPatternDetected';
      }

      return 'componentPatternDetected';
    }

    return {
      ImportDeclaration(node) {
        if (node.source.value.includes('styles/components') || 
            node.source.value.includes('designSystem')) {
          designSystemImports.add('designSystem');
        }
        
        if (node.source.value.includes('../ui/') || node.source.value.includes('./ui/')) {
          node.specifiers.forEach(spec => {
            if (spec.type === 'ImportSpecifier' || spec.type === 'ImportDefaultSpecifier') {
              componentImports.add(spec.local.name);
            }
          });
        }
      },

      JSXOpeningElement(node) {
        const elementName = node.name.name;
        
        // Track HTML element usage
        if (typeof elementName === 'string' && elementName.toLowerCase() === elementName) {
          if (!htmlElementUsage.has(elementName)) {
            htmlElementUsage.set(elementName, []);
          }
          htmlElementUsage.get(elementName).push(node);
        }

        // Check if element should use design system component
        if (enforceComponents.includes(elementName)) {
          const classNameAttr = node.attributes.find(attr => 
            attr.name && attr.name.name === 'className'
          );
          
          let className = '';
          if (classNameAttr && classNameAttr.value) {
            if (classNameAttr.value.type === 'Literal') {
              className = classNameAttr.value.value;
            } else if (classNameAttr.value.type === 'JSXExpressionContainer') {
              const expr = classNameAttr.value.expression;
              if (expr.type === 'Literal') {
                className = expr.value;
              }
            }
          }

          // Skip if exception is allowed
          if (isExceptionAllowed(className)) {
            return;
          }

          const recommendedComponent = getRecommendedComponent(elementName, className);
          const messageId = getMessageId(elementName, className);

          if (recommendedComponent && !componentImports.has(recommendedComponent)) {
            context.report({
              node,
              messageId,
              data: { 
                element: elementName,
                component: recommendedComponent,
                pattern: className
              }
            });
          }
        }

        // Check for component patterns in className
        if (node.attributes) {
          const classNameAttr = node.attributes.find(attr => 
            attr.name && attr.name.name === 'className'
          );
          
          if (classNameAttr && classNameAttr.value) {
            let className = '';
            if (classNameAttr.value.type === 'Literal') {
              className = classNameAttr.value.value;
            } else if (classNameAttr.value.type === 'JSXExpressionContainer') {
              const expr = classNameAttr.value.expression;
              if (expr.type === 'Literal') {
                className = expr.value;
              }
            }

            const detectedPattern = detectComponentPattern(className);
            if (detectedPattern && strictMode) {
              const componentName = detectedPattern.charAt(0).toUpperCase() + detectedPattern.slice(1);
              
              if (designSystemComponents.has(componentName) && !componentImports.has(componentName)) {
                context.report({
                  node,
                  messageId: 'componentPatternDetected',
                  data: { pattern: detectedPattern }
                });
              }
            }
          }
        }
      },

      JSXElement(node) {
        const elementName = node.openingElement.name.name;
        
        // Check if component is used but not imported
        if (typeof elementName === 'string' && 
            elementName.charAt(0) === elementName.charAt(0).toUpperCase() &&
            designSystemComponents.has(elementName) &&
            !componentImports.has(elementName)) {
          
          context.report({
            node,
            messageId: 'missingComponentImport',
            data: { component: elementName }
          });
        }
      },

      'Program:exit'() {
        // Check for inconsistent component usage
        htmlElementUsage.forEach((nodes, elementName) => {
          if (nodes.length > 1 && enforceComponents.includes(elementName)) {
            const hasDesignSystemUsage = componentImports.has(getRecommendedComponent(elementName, ''));
            const hasCustomUsage = nodes.length > 0;
            
            if (hasDesignSystemUsage && hasCustomUsage) {
              nodes.forEach(node => {
                context.report({
                  node,
                  messageId: 'inconsistentComponentUsage',
                  data: { element: elementName }
                });
              });
            }
          }
        });
      }
    };
  }
}; 