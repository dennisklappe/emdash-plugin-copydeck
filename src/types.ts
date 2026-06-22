/** Props passed to every field widget component by the EmDash admin. */
export interface FieldWidgetProps {
  /** Current field value (for this widget: an array of objects). */
  value: unknown;
  /** Update the field value. Must receive the complete new value. */
  onChange: (value: unknown) => void;
  /** Field label from the schema. */
  label: string;
  /** HTML id attribute. */
  id: string;
  /** Whether the field is required. */
  required?: boolean;
  /** Widget-specific options from the field definition. */
  options?: Record<string, unknown>;
  /** When true, render compactly (hide the top-level label). */
  minimal?: boolean;
}
