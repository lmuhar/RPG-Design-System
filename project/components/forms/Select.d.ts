export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** @startingPoint section="Forms" subtitle="Native-backed dropdown select" viewport="700x120" */
  options: SelectOption[];
  disabled?: boolean;
}
