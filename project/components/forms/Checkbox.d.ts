export interface CheckboxProps {
  label?: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** @startingPoint section="Forms" subtitle="Checkbox with label" viewport="700x100" */
  disabled?: boolean;
}
