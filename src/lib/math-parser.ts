export function evaluateExpression(expression: string): number {
  try {
    // Sanitize the expression to allow only valid characters
    const sanitizedExpression = expression.replace(/[^-()\d/*+.]/g, '');
    
    if (sanitizedExpression.length === 0) {
        throw new Error("Empty expression.");
    }
    
    // Using Function constructor is safer than eval, but still requires caution.
    // It doesn't have access to local scope.
    const result = new Function(`return ${sanitizedExpression}`)();

    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error("Invalid calculation result.");
    }

    return result;

  } catch (error) {
    console.error("Evaluation error:", error);
    throw new Error("Invalid mathematical expression.");
  }
}
