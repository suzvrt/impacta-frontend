/**
 * ESLint rule: no-hardcoded-styles
 * 
 * Detects hardcoded styles that should use the design system instead.
 * This rule checks for:
 * - Hardcoded colors (hex, rgb, rgba, hsl, hsla)
 * - Hardcoded spacing values
 * - Hardcoded typography values
 * - Hardcoded shadows
 * - Hardcoded border radius
 * - Tailwind classes that should use design system
 */

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow hardcoded styles that should use design system',
      category: 'Best Practices',
      recommended: true,
    },
    fixable: null,
    schema: [
      {
        type: 'object',
        properties: {
          allowedColors: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of allowed hardcoded colors'
          },
          allowedSpacing: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of allowed hardcoded spacing values'
          },
          skipDesignSystemCheck: {
            type: 'boolean',
            description: 'Skip checking if design system is imported'
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      hardcodedColor: 'Hardcoded color "{{value}}" found. Use design system colors instead (e.g., designSystem.colors.primary)',
      hardcodedSpacing: 'Hardcoded spacing "{{value}}" found. Use design system spacing instead (e.g., designSystem.spacing.md)',
      hardcodedTypography: 'Hardcoded typography "{{value}}" found. Use design system typography instead (e.g., designSystem.typography.body)',
      hardcodedShadow: 'Hardcoded shadow "{{value}}" found. Use design system shadows instead (e.g., designSystem.shadows.md)',
      hardcodedBorderRadius: 'Hardcoded border radius "{{value}}" found. Use design system border radius instead (e.g., designSystem.borderRadius.md)',
      tailwindClass: 'Tailwind class "{{value}}" should use design system instead (e.g., designSystem.colors.primary)',
      missingDesignSystem: 'File uses hardcoded styles but does not import design system. Add: import { designSystem } from "../../styles/components"'
    }
  },

  create(context) {
    const options = context.options[0] || {};
    const allowedColors = options.allowedColors || [
      '#12130F', '#5B9279', '#8FCB9B', '#EAE6E5', '#8F8073', // impacta palette
      '#ffffff', '#000000', '#fff', '#000', // Common colors
      'transparent', 'currentColor', 'inherit'
    ];
    const allowedSpacing = options.allowedSpacing || [
      '0', '1px', '2px', '100%', '50%', 'auto', 'inherit'
    ];
    const skipDesignSystemCheck = options.skipDesignSystemCheck || false;

    let hasDesignSystemImport = false;
    const violations = [];

    // Pattern definitions
    const patterns = {
      hexColors: /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g,
      rgbColors: /rgb\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)/g,
      rgbaColors: /rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)/g,
      hslColors: /hsl\s*\(\s*\d+\s*,\s*\d+%?\s*,\s*\d+%?\s*\)/g,
      hslaColors: /hsla\s*\(\s*\d+\s*,\s*\d+%?\s*,\s*\d+%?\s*,\s*[\d.]+\s*\)/g,
      hardcodedSpacing: /\b(\d+(?:\.\d+)?)(px|rem|em)\b/g,
      hardcodedFontSizes: /text-\[[\d.]+(?:px|rem|em)\]/g,
      hardcodedLineHeights: /leading-\[[\d.]+(?:px|rem|em)?\]/g,
      hardcodedShadows: /shadow-\[.*?\]/g,
      hardcodedBorderRadius: /rounded-\[[\d.]+(?:px|rem|em)\]/g,
      tailwindColorClasses: /\b(bg|text|border)-(blue|red|green|yellow|purple|pink|indigo|gray|slate|zinc|neutral|stone|orange|amber|lime|emerald|teal|cyan|sky|violet|fuchsia|rose)-\d+\b/g
    };

    function checkStringForViolations(value, node) {
      Object.entries(patterns).forEach(([patternName, pattern]) => {
        let match;
        const globalPattern = new RegExp(pattern.source, pattern.flags);
        
        while ((match = globalPattern.exec(value)) !== null) {
          const matchedValue = match[0];
          
          // Skip allowed values
          if (patternName.includes('Color') && allowedColors.includes(matchedValue.toLowerCase())) {
            continue;
          }
          if (patternName.includes('Spacing') && allowedSpacing.includes(matchedValue)) {
            continue;
          }
          
          // Determine message type
          let messageId;
          if (patternName.includes('Color') || patternName === 'tailwindColorClasses') {
            messageId = patternName === 'tailwindColorClasses' ? 'tailwindClass' : 'hardcodedColor';
          } else if (patternName.includes('Spacing')) {
            messageId = 'hardcodedSpacing';
          } else if (patternName.includes('Font') || patternName.includes('Leading')) {
            messageId = 'hardcodedTypography';
          } else if (patternName.includes('Shadow')) {
            messageId = 'hardcodedShadow';
          } else if (patternName.includes('BorderRadius')) {
            messageId = 'hardcodedBorderRadius';
          }
          
          violations.push({
            node,
            messageId,
            data: { value: matchedValue }
          });
        }
      });
    }

    return {
      ImportDeclaration(node) {
        if (node.source.value.includes('styles/components') || 
            node.source.value.includes('designSystem')) {
          hasDesignSystemImport = true;
        }
      },

      Literal(node) {
        if (typeof node.value === 'string') {
          checkStringForViolations(node.value, node);
        }
      },

      TemplateLiteral(node) {
        node.quasis.forEach(quasi => {
          if (quasi.value.raw) {
            checkStringForViolations(quasi.value.raw, node);
          }
        });
      },

      JSXAttribute(node) {
        if (node.name.name === 'className' && node.value) {
          if (node.value.type === 'Literal') {
            checkStringForViolations(node.value.value, node);
          } else if (node.value.type === 'JSXExpressionContainer') {
            const expr = node.value.expression;
            if (expr.type === 'Literal') {
              checkStringForViolations(expr.value, node);
            } else if (expr.type === 'TemplateLiteral') {
              expr.quasis.forEach(quasi => {
                if (quasi.value.raw) {
                  checkStringForViolations(quasi.value.raw, node);
                }
              });
            }
          }
        }
      },

      'Program:exit'() {
        // Report violations
        violations.forEach(violation => {
          context.report(violation);
        });

        // Check if design system should be imported
        if (!skipDesignSystemCheck && violations.length > 0 && !hasDesignSystemImport) {
          context.report({
            node: context.getSourceCode().ast,
            messageId: 'missingDesignSystem'
          });
        }
      }
    };
  }
}; 