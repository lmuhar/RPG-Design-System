export interface ProgressBarProps {
  value: number;
  max: number;
  /** @startingPoint section="Data" subtitle="Quest item collection progress" viewport="700x100" */
  tone?: 'success' | 'deficit' | 'active' | 'info';
  showLabel?: boolean;
}
