const config = {
	'apps/web/src/**/*.{js,jsx,ts,tsx}': [
		'yarn workspace @project-unifin/web run eslint:fix',
	],

	'apps/web/**/*.{css,scss}': [
		'yarn workspace @project-unifin/web run stylelint:fix',
	],
}

export default config