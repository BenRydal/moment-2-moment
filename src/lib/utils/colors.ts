export type ColorTint = 'brass' | 'indigo' | 'rust' | 'sage' | 'mist' | 'brass-light' | 'dark';

export const tintBg: Record<ColorTint, string> = {
	brass: 'bg-brass/10 border-brass/20',
	indigo: 'bg-indigo/10 border-indigo/20',
	rust: 'bg-rust/10 border-rust/20',
	sage: 'bg-sage/10 border-sage/20',
	mist: 'bg-mist/10 border-mist/20',
	'brass-light': 'bg-brass-light/10 border-brass-light/20',
	dark: 'bg-ink/80 border-ink/60'
};

export const tintText: Record<ColorTint, string> = {
	brass: 'bg-brass/10 text-brass border-brass/20',
	indigo: 'bg-indigo/10 text-indigo border-indigo/20',
	rust: 'bg-rust/10 text-rust border-rust/20',
	sage: 'bg-sage/10 text-sage border-sage/20',
	mist: 'bg-mist/10 text-mist border-mist/20',
	'brass-light': 'bg-brass-light/10 text-brass-light border-brass-light/20',
	dark: 'bg-ink/80 text-ink border-ink/60'
};

export const tintDot: Record<ColorTint, string> = {
	brass: 'bg-brass',
	indigo: 'bg-indigo',
	rust: 'bg-rust',
	sage: 'bg-sage',
	mist: 'bg-mist',
	'brass-light': 'bg-brass-light',
	dark: 'bg-ink'
};

export const tintBorder: Record<ColorTint, string> = {
	brass: 'border-l-brass',
	indigo: 'border-l-indigo',
	rust: 'border-l-rust',
	sage: 'border-l-sage',
	mist: 'border-l-mist',
	'brass-light': 'border-l-brass-light',
	dark: 'border-l-ink'
};
