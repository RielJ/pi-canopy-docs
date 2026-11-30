// @ts-check

/* Gives untitled shell blocks a label, so their frame header reads "Terminal" or "PowerShell"
   instead of sitting empty. A block with its own title keeps it. */

/** @type {Record<string, string>} */
const labels = {
	sh: 'Terminal',
	bash: 'Terminal',
	shell: 'Terminal',
	zsh: 'Terminal',
	powershell: 'PowerShell',
	ps1: 'PowerShell',
	pwsh: 'PowerShell',
};

/** @returns {import('@expressive-code/core').ExpressiveCodePlugin} */
export function defaultTitles() {
	return {
		name: 'pi-canopy-default-titles',
		hooks: {
			preprocessMetadata: ({ codeBlock }) => {
				const label = labels[codeBlock.language];
				if (label && !codeBlock.props.title) codeBlock.props.title = label;
			},
		},
	};
}
