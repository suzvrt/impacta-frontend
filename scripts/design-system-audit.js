#!/usr/bin/env node

/**
 * Impacta Brasil Design System Audit Script
 * 
 * This script scans the codebase to identify hardcoded styles that should
 * be using the design system instead. It helps maintain consistency and
 * identifies areas for improvement.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// ES module compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const config = {
  srcDir: 'src',
  excludeDirs: ['node_modules', 'dist', '.git', 'public'],
  fileExtensions: ['.tsx', '.ts', '.jsx', '.js'],
  outputFile: 'design-system-audit-report.md',
  
  // Design system patterns to check
  designSystemImportPattern: /import\s+.*designSystem.*from.*['"].*styles\/components['"]|import\s+.*{.*designSystem.*}.*from/,
  
  // Hardcoded style patterns to detect
  patterns: {
    // Color violations
    hexColors: /#[0-9a-fA-F]{3,8}/g,
    rgbColors: /rgb\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)/g,
    rgbaColors: /rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)/g,
    hslColors: /hsl\s*\(\s*\d+\s*,\s*\d+%?\s*,\s*\d+%?\s*\)/g,
    hslaColors: /hsla\s*\(\s*\d+\s*,\s*\d+%?\s*,\s*\d+%?\s*,\s*[\d.]+\s*\)/g,
    
    // Spacing violations (hardcoded px, rem, em values)
    hardcodedSpacing: /\b(\d+(?:\.\d+)?)(px|rem|em)\b/g,
    
    // Typography violations
    hardcodedFontSizes: /text-\[[\d.]+(?:px|rem|em)\]/g,
    hardcodedLineHeights: /leading-\[[\d.]+(?:px|rem|em)?\]/g,
    
    // Shadow violations
    hardcodedShadows: /shadow-\[.*?\]/g,
    
    // Border radius violations
    hardcodedBorderRadius: /rounded-\[[\d.]+(?:px|rem|em)\]/g,
    
    // Common Tailwind classes that should use design system
    shouldUseDesignSystem: [
      // Colors that should use design system
      /bg-(blue|red|green|yellow|purple|pink|indigo|gray)-\d+/g,
      /text-(blue|red|green|yellow|purple|pink|indigo|gray)-\d+/g,
      /border-(blue|red|green|yellow|purple|pink|indigo|gray)-\d+/g,
      
      // Common component patterns
      /className="[^"]*btn[^"]*"/g,
      /className="[^"]*button[^"]*"/g,
      /className="[^"]*card[^"]*"/g,
      /className="[^"]*modal[^"]*"/g,
      /className="[^"]*form[^"]*"/g,
    ]
  }
};

// Report data structure
const report = {
  summary: {
    totalFiles: 0,
    violationsFound: 0,
    filesWithViolations: 0,
    designSystemUsage: 0,
    timestamp: new Date().toISOString()
  },
  violations: {
    colors: [],
    spacing: [],
    typography: [],
    components: [],
    shadows: [],
    borderRadius: [],
    missing: []
  },
  recommendations: [],
  designSystemUsage: []
};

/**
 * Get all files to scan
 */
function getFilesToScan(dir, allFiles = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !config.excludeDirs.includes(file)) {
      getFilesToScan(fullPath, allFiles);
    } else if (stat.isFile() && config.fileExtensions.some(ext => file.endsWith(ext))) {
      allFiles.push(fullPath);
    }
  });
  
  return allFiles;
}

/**
 * Check if file uses design system
 */
function usesDesignSystem(content) {
  return config.designSystemImportPattern.test(content);
}

/**
 * Find color violations
 */
function findColorViolations(content, filePath) {
  const violations = [];
  const patterns = [
    { type: 'hex', pattern: config.patterns.hexColors },
    { type: 'rgb', pattern: config.patterns.rgbColors },
    { type: 'rgba', pattern: config.patterns.rgbaColors },
    { type: 'hsl', pattern: config.patterns.hslColors },
    { type: 'hsla', pattern: config.patterns.hslaColors }
  ];
  
  patterns.forEach(({ type, pattern }) => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      // Skip colors that are likely design system colors
      const colorValue = match[0];
      if (shouldSkipColor(colorValue)) continue;
      
      const lineNumber = getLineNumber(content, match.index);
      const context = getContext(content, match.index);
      
      violations.push({
        type: 'color',
        subtype: type,
        value: colorValue,
        file: filePath,
        line: lineNumber,
        context: context,
        recommendation: getColorRecommendation(colorValue)
      });
    }
  });
  
  return violations;
}

/**
 * Should skip certain colors (design system colors, common values)
 */
function shouldSkipColor(color) {
  const skipColors = [
    '#5B9279', // impacta-blue
    '#8FCB9B', // impacta-cyan
    '#12130F', // impacta-dark-blue
    '#ffffff', // white
    '#000000', // black
    'rgb(255, 255, 255)',
    'rgb(0, 0, 0)',
    'rgba(0, 0, 0, 0)',
    'rgba(255, 255, 255, 0)'
  ];
  
  return skipColors.includes(color.toLowerCase());
}

/**
 * Find spacing violations
 */
function findSpacingViolations(content, filePath) {
  const violations = [];
  let match;
  
  while ((match = config.patterns.hardcodedSpacing.exec(content)) !== null) {
    const value = match[0];
    const lineNumber = getLineNumber(content, match.index);
    const context = getContext(content, match.index);
    
    // Skip common values that are likely intentional
    if (shouldSkipSpacing(value)) continue;
    
    violations.push({
      type: 'spacing',
      value: value,
      file: filePath,
      line: lineNumber,
      context: context,
      recommendation: getSpacingRecommendation(value)
    });
  }
  
  return violations;
}

/**
 * Should skip certain spacing values
 */
function shouldSkipSpacing(value) {
  const skipValues = ['0px', '1px', '2px', '100%', '0rem', '1rem'];
  return skipValues.includes(value);
}

/**
 * Find typography violations
 */
function findTypographyViolations(content, filePath) {
  const violations = [];
  const patterns = [
    { type: 'fontSize', pattern: config.patterns.hardcodedFontSizes },
    { type: 'lineHeight', pattern: config.patterns.hardcodedLineHeights }
  ];
  
  patterns.forEach(({ type, pattern }) => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const lineNumber = getLineNumber(content, match.index);
      const context = getContext(content, match.index);
      
      violations.push({
        type: 'typography',
        subtype: type,
        value: match[0],
        file: filePath,
        line: lineNumber,
        context: context,
        recommendation: getTypographyRecommendation(match[0])
      });
    }
  });
  
  return violations;
}

/**
 * Find component violations
 */
function findComponentViolations(content, filePath) {
  const violations = [];
  
  config.patterns.shouldUseDesignSystem.forEach((pattern, index) => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const lineNumber = getLineNumber(content, match.index);
      const context = getContext(content, match.index);
      
      violations.push({
        type: 'component',
        value: match[0],
        file: filePath,
        line: lineNumber,
        context: context,
        recommendation: getComponentRecommendation(match[0])
      });
    }
  });
  
  return violations;
}

/**
 * Find shadow violations
 */
function findShadowViolations(content, filePath) {
  const violations = [];
  let match;
  
  while ((match = config.patterns.hardcodedShadows.exec(content)) !== null) {
    const lineNumber = getLineNumber(content, match.index);
    const context = getContext(content, match.index);
    
    violations.push({
      type: 'shadow',
      value: match[0],
      file: filePath,
      line: lineNumber,
      context: context,
      recommendation: 'Use designSystem.shadows for consistent shadow values'
    });
  }
  
  return violations;
}

/**
 * Find border radius violations
 */
function findBorderRadiusViolations(content, filePath) {
  const violations = [];
  let match;
  
  while ((match = config.patterns.hardcodedBorderRadius.exec(content)) !== null) {
    const lineNumber = getLineNumber(content, match.index);
    const context = getContext(content, match.index);
    
    violations.push({
      type: 'borderRadius',
      value: match[0],
      file: filePath,
      line: lineNumber,
      context: context,
      recommendation: 'Use standard Tailwind rounded classes or designSystem.borderRadius'
    });
  }
  
  return violations;
}

/**
 * Get line number from content and index
 */
function getLineNumber(content, index) {
  return content.substring(0, index).split('\n').length;
}

/**
 * Get context around a match
 */
function getContext(content, index, contextLength = 50) {
  const start = Math.max(0, index - contextLength);
  const end = Math.min(content.length, index + contextLength);
  return content.substring(start, end).replace(/\n/g, '\\n');
}

/**
 * Get color recommendation
 */
function getColorRecommendation(color) {
  const colorMap = {
    '#3b82f6': 'designSystem.colors.primary',
    '#ef4444': 'designSystem.colors.error',
    '#22c55e': 'designSystem.colors.success',
    '#f59e0b': 'designSystem.colors.warning'
  };
  
  return colorMap[color] || 'Consider using designSystem.colors or Tailwind color classes';
}

/**
 * Get spacing recommendation
 */
function getSpacingRecommendation(spacing) {
  const spacingMap = {
    '4px': 'p-1 or m-1',
    '8px': 'p-2 or m-2',
    '12px': 'p-3 or m-3',
    '16px': 'p-4 or m-4',
    '20px': 'p-5 or m-5',
    '24px': 'p-6 or m-6',
    '32px': 'p-8 or m-8'
  };
  
  return spacingMap[spacing] || 'Use Tailwind spacing classes (p-*, m-*, space-*, gap-*)';
}

/**
 * Get typography recommendation
 */
function getTypographyRecommendation(typography) {
  if (typography.includes('text-[')) {
    return 'Use designSystem.typography or Tailwind text-* classes';
  }
  if (typography.includes('leading-[')) {
    return 'Use Tailwind leading-* classes';
  }
  return 'Use designSystem.typography for consistent typography';
}

/**
 * Get component recommendation
 */
function getComponentRecommendation(component) {
  if (component.includes('btn') || component.includes('button')) {
    return 'Use designSystem.button or <Button> component';
  }
  if (component.includes('card')) {
    return 'Use designSystem.card or <Card> component';
  }
  if (component.includes('modal')) {
    return 'Use designSystem.modal patterns';
  }
  if (component.includes('form')) {
    return 'Use designSystem.form patterns';
  }
  if (component.includes('bg-') || component.includes('text-') || component.includes('border-')) {
    return 'Consider using designSystem.colors for brand consistency';
  }
  return 'Consider using design system patterns';
}

/**
 * Analyze a single file
 */
function analyzeFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const violations = [];
    
    // Check if file uses design system
    const usesDS = usesDesignSystem(content);
    if (usesDS) {
      report.summary.designSystemUsage++;
      report.designSystemUsage.push(filePath);
    }
    
    // Find all types of violations
    violations.push(...findColorViolations(content, filePath));
    violations.push(...findSpacingViolations(content, filePath));
    violations.push(...findTypographyViolations(content, filePath));
    violations.push(...findComponentViolations(content, filePath));
    violations.push(...findShadowViolations(content, filePath));
    violations.push(...findBorderRadiusViolations(content, filePath));
    
    // Categorize violations
    violations.forEach(violation => {
      switch (violation.type) {
        case 'color':
          report.violations.colors.push(violation);
          break;
        case 'spacing':
          report.violations.spacing.push(violation);
          break;
        case 'typography':
          report.violations.typography.push(violation);
          break;
        case 'component':
          report.violations.components.push(violation);
          break;
        case 'shadow':
          report.violations.shadows.push(violation);
          break;
        case 'borderRadius':
          report.violations.borderRadius.push(violation);
          break;
      }
    });
    
    // Check for missing design system import
    if (violations.length > 0 && !usesDS) {
      report.violations.missing.push({
        type: 'missing-import',
        file: filePath,
        recommendation: 'Import designSystem from @/styles/components to use design system patterns'
      });
    }
    
    if (violations.length > 0) {
      report.summary.filesWithViolations++;
      report.summary.violationsFound += violations.length;
    }
    
    return violations;
  } catch (error) {
    console.error(`Error analyzing file ${filePath}:`, error.message);
    return [];
  }
}

/**
 * Generate recommendations
 */
function generateRecommendations() {
  const recommendations = [];
  
  // Color recommendations
  if (report.violations.colors.length > 0) {
    recommendations.push({
      priority: 'high',
      category: 'Colors',
      issue: `Found ${report.violations.colors.length} hardcoded color values`,
      solution: 'Replace with designSystem.colors or Tailwind color classes',
      impact: 'Improves brand consistency and maintainability'
    });
  }
  
  // Spacing recommendations
  if (report.violations.spacing.length > 0) {
    recommendations.push({
      priority: 'medium',
      category: 'Spacing',
      issue: `Found ${report.violations.spacing.length} hardcoded spacing values`,
      solution: 'Use Tailwind spacing classes (p-*, m-*, space-*, gap-*)',
      impact: 'Ensures consistent spacing throughout the application'
    });
  }
  
  // Component recommendations
  if (report.violations.components.length > 0) {
    recommendations.push({
      priority: 'high',
      category: 'Components',
      issue: `Found ${report.violations.components.length} instances where design system components should be used`,
      solution: 'Replace with designSystem patterns or UI components',
      impact: 'Improves consistency and reduces code duplication'
    });
  }
  
  // Missing import recommendations
  if (report.violations.missing.length > 0) {
    recommendations.push({
      priority: 'medium',
      category: 'Design System Usage',
      issue: `${report.violations.missing.length} files with violations don't import design system`,
      solution: 'Add design system import and replace hardcoded styles',
      impact: 'Enables proper design system usage'
    });
  }
  
  // Overall design system adoption
  const adoptionRate = (report.summary.designSystemUsage / report.summary.totalFiles * 100).toFixed(1);
  if (adoptionRate < 80) {
    recommendations.push({
      priority: 'low',
      category: 'Adoption',
      issue: `Design system adoption rate is ${adoptionRate}%`,
      solution: 'Gradually migrate components to use design system patterns',
      impact: 'Improves overall code consistency and maintainability'
    });
  }
  
  report.recommendations = recommendations;
}

/**
 * Generate markdown report
 */
function generateMarkdownReport() {
  const { summary, violations, recommendations, designSystemUsage } = report;
  
  let markdown = `# Impacta Brasil Design System Audit Report

## Executive Summary

- **Scan Date**: ${new Date(summary.timestamp).toLocaleString()}
- **Files Scanned**: ${summary.totalFiles}
- **Files with Violations**: ${summary.filesWithViolations}
- **Total Violations**: ${summary.violationsFound}
- **Design System Usage**: ${summary.designSystemUsage} files (${(summary.designSystemUsage / summary.totalFiles * 100).toFixed(1)}%)

## Violation Summary

| Category | Count | Severity |
|----------|-------|----------|
| Colors | ${violations.colors.length} | High |
| Components | ${violations.components.length} | High |
| Spacing | ${violations.spacing.length} | Medium |
| Typography | ${violations.typography.length} | Medium |
| Shadows | ${violations.shadows.length} | Low |
| Border Radius | ${violations.borderRadius.length} | Low |
| Missing Imports | ${violations.missing.length} | Medium |

## Detailed Violations

`;

  // Color violations
  if (violations.colors.length > 0) {
    markdown += `### 🎨 Color Violations (${violations.colors.length})

These hardcoded colors should be replaced with design system colors or Tailwind classes:

| File | Line | Value | Type | Recommendation |
|------|------|-------|------|----------------|
`;
    violations.colors.forEach(v => {
      markdown += `| ${v.file} | ${v.line} | \`${v.value}\` | ${v.subtype} | ${v.recommendation} |\n`;
    });
    markdown += '\n';
  }

  // Component violations
  if (violations.components.length > 0) {
    markdown += `### 🧩 Component Violations (${violations.components.length})

These should use design system components or patterns:

| File | Line | Current Usage | Recommendation |
|------|------|---------------|----------------|
`;
    violations.components.slice(0, 20).forEach(v => {
      markdown += `| ${v.file} | ${v.line} | \`${v.value}\` | ${v.recommendation} |\n`;
    });
    if (violations.components.length > 20) {
      markdown += `\n*Showing first 20 of ${violations.components.length} violations...*\n`;
    }
    markdown += '\n';
  }

  // Spacing violations
  if (violations.spacing.length > 0) {
    markdown += `### 📐 Spacing Violations (${violations.spacing.length})

These hardcoded spacing values should use Tailwind classes:

| File | Line | Value | Recommendation |
|------|------|-------|----------------|
`;
    violations.spacing.slice(0, 15).forEach(v => {
      markdown += `| ${v.file} | ${v.line} | \`${v.value}\` | ${v.recommendation} |\n`;
    });
    if (violations.spacing.length > 15) {
      markdown += `\n*Showing first 15 of ${violations.spacing.length} violations...*\n`;
    }
    markdown += '\n';
  }

  // Typography violations
  if (violations.typography.length > 0) {
    markdown += `### 📝 Typography Violations (${violations.typography.length})

These hardcoded typography values should use design system patterns:

| File | Line | Value | Type | Recommendation |
|------|------|-------|------|----------------|
`;
    violations.typography.forEach(v => {
      markdown += `| ${v.file} | ${v.line} | \`${v.value}\` | ${v.subtype} | ${v.recommendation} |\n`;
    });
    markdown += '\n';
  }

  // Missing imports
  if (violations.missing.length > 0) {
    markdown += `### 📦 Missing Design System Imports (${violations.missing.length})

These files have style violations but don't import the design system:

`;
    violations.missing.forEach(v => {
      markdown += `- **${v.file}**: ${v.recommendation}\n`;
    });
    markdown += '\n';
  }

  // Recommendations
  if (recommendations.length > 0) {
    markdown += `## 🎯 Recommendations

`;
    recommendations.forEach((rec, index) => {
      const priorityEmoji = rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🟢';
      markdown += `### ${priorityEmoji} ${rec.category} (${rec.priority.toUpperCase()} Priority)

**Issue**: ${rec.issue}
**Solution**: ${rec.solution}
**Impact**: ${rec.impact}

`;
    });
  }

  // Design system usage
  if (designSystemUsage.length > 0) {
    markdown += `## ✅ Files Using Design System (${designSystemUsage.length})

These files are already importing and using the design system:

`;
    designSystemUsage.forEach(file => {
      markdown += `- ${file}\n`;
    });
    markdown += '\n';
  }

  markdown += `## 🛠️ Next Steps

1. **Immediate Actions** (High Priority):
   - Fix color violations by replacing with design system colors
   - Replace hardcoded component styles with design system patterns
   
2. **Short-term** (Medium Priority):
   - Update spacing to use Tailwind classes
   - Add design system imports to files with violations
   
3. **Long-term** (Low Priority):
   - Standardize shadows and border radius usage
   - Improve overall design system adoption rate

## 📊 ESLint Rule Targets

Based on this audit, create ESLint rules to catch:

1. **no-hardcoded-colors**: Detect hex, rgb, hsl color values
2. **no-hardcoded-spacing**: Detect arbitrary spacing values
3. **prefer-design-system**: Suggest design system patterns for common classes
4. **require-design-system-import**: Ensure design system is imported when needed

## Conclusion

Current design system adoption: **${(summary.designSystemUsage / summary.totalFiles * 100).toFixed(1)}%**

${summary.violationsFound > 0 
  ? `Found ${summary.violationsFound} violations across ${summary.filesWithViolations} files. Focus on high-priority color and component violations first.`
  : 'Excellent! No major violations found. The codebase is well-aligned with the design system.'
}

---
*Report generated by impacta Design System Audit Tool*
`;

  return markdown;
}

/**
 * Main execution function
 */
function main() {
  console.log('🔍 Starting impacta Design System Audit...\n');
  
  // Check if we're in the right directory
  if (!fs.existsSync(config.srcDir)) {
    console.error(`❌ Error: ${config.srcDir} directory not found. Make sure you're in the project root.`);
    process.exit(1);
  }
  
  // Get all files to scan
  console.log(`📁 Scanning ${config.srcDir} directory...`);
  const files = getFilesToScan(config.srcDir);
  report.summary.totalFiles = files.length;
  
  console.log(`📄 Found ${files.length} files to analyze\n`);
  
  // Analyze each file
  console.log('🔍 Analyzing files...');
  const startTime = Date.now();
  
  files.forEach((file, index) => {
    if (index % 10 === 0) {
      console.log(`Progress: ${index + 1}/${files.length} files`);
    }
    analyzeFile(file);
  });
  
  const endTime = Date.now();
  console.log(`✅ Analysis complete in ${endTime - startTime}ms\n`);
  
  // Generate recommendations
  console.log('📋 Generating recommendations...');
  generateRecommendations();
  
  // Generate report
  console.log('📊 Generating report...');
  const markdown = generateMarkdownReport();
  
  // Write report to file
  fs.writeFileSync(config.outputFile, markdown);
  
  // Display summary
  console.log('\n📈 AUDIT SUMMARY');
  console.log('═'.repeat(50));
  console.log(`Files Scanned: ${report.summary.totalFiles}`);
  console.log(`Files with Violations: ${report.summary.filesWithViolations}`);
  console.log(`Total Violations: ${report.summary.violationsFound}`);
  console.log(`Design System Usage: ${report.summary.designSystemUsage} files (${(report.summary.designSystemUsage / report.summary.totalFiles * 100).toFixed(1)}%)`);
  console.log('\nViolation Breakdown:');
  console.log(`  Colors: ${report.violations.colors.length}`);
  console.log(`  Components: ${report.violations.components.length}`);
  console.log(`  Spacing: ${report.violations.spacing.length}`);
  console.log(`  Typography: ${report.violations.typography.length}`);
  console.log(`  Shadows: ${report.violations.shadows.length}`);
  console.log(`  Border Radius: ${report.violations.borderRadius.length}`);
  console.log(`  Missing Imports: ${report.violations.missing.length}`);
  
  console.log(`\n📄 Detailed report saved to: ${config.outputFile}`);
  
  if (report.summary.violationsFound > 0) {
    console.log('\n🎯 Top Recommendations:');
    report.recommendations.slice(0, 3).forEach(rec => {
      const priority = rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🟢';
      console.log(`  ${priority} ${rec.category}: ${rec.issue}`);
    });
  } else {
    console.log('\n🎉 Excellent! No major violations found.');
  }
  
  console.log('\n✨ Audit complete! Use this data to configure ESLint rules.\n');
}

// Run the audit
if (import.meta.url.startsWith('file:') && import.meta.url.includes(path.basename(process.argv[1]))) {
  main();
}

export {
  main,
  analyzeFile,
  generateMarkdownReport,
  config
}; 