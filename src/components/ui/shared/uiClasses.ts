export const toneClasses = {
  green: 'bg-linear-to-br from-[#88cf52] to-[#60b947]',
  blue: 'bg-linear-to-br from-[#5ba9f1] to-[#447bd6]',
  pink: 'bg-linear-to-br from-[#ff9ea6] to-[#ff7d7a]',
  violet: 'bg-linear-to-br from-[#7b7be8] to-[#5d63c6]',
  orange: 'bg-linear-to-br from-[#ffcb4d] to-[#ffa226]',
  teal: 'bg-linear-to-br from-[#51cfd2] to-[#2ca6bf]',
  amber: 'bg-linear-to-br from-[#ffca84] to-[#f6a950]',
}

export const surfaceClass =
  'rounded-[22px] border border-[var(--panel-border)] bg-[var(--panel-bg)] shadow-[0_18px_45px_var(--panel-shadow),inset_0_1px_0_var(--panel-inset)] backdrop-blur-[10px]'

export const subtlePanelClass =
  'rounded-[22px] border border-[var(--project-panel-border)] bg-[var(--project-panel-bg)] shadow-[inset_0_1px_0_var(--project-panel-inset)]'

export const toolbarPanelClass =
  'border border-[var(--panel-border)] bg-[var(--toolbar-bg)] shadow-[0_18px_36px_var(--soft-shadow)]'

export const subtleBadgeClass =
  'inline-flex min-h-8 items-center justify-center rounded-full border border-[var(--panel-border)] bg-[var(--surface-subtle)] px-3 text-[0.8rem] font-semibold text-[var(--text-muted)]'

export const strongBadgeClass =
  'inline-flex min-h-8 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 text-[0.8rem] font-bold text-[var(--accent-text)]'

export const chipClass =
  'inline-flex min-h-8 items-center justify-center rounded-full border border-[var(--chip-border)] bg-[var(--chip-bg)] px-3 text-[0.8rem] font-bold text-[var(--chip-text)]'

export const sectionTitleClass =
  'm-0 text-[clamp(1.1rem,2vw,1.55rem)] leading-[1.4] text-[var(--text-strong)]'

export const contentWidthClass =
  'mx-auto w-[min(1120px,calc(100%-2rem))] max-sm:w-[min(1120px,calc(100%-1rem))]'
