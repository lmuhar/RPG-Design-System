export interface SwitchProps {
  label?: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** @startingPoint section="Forms" subtitle="Toggle switch" viewport="700x100" */
  disabled?: boolean;
}
