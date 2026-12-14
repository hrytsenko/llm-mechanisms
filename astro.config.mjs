// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/hrytsenko/llm-mechanisms';

/**
 * A sidebar group listing the terms in one directory.
 * Terms are ordered by `sidebar.order` in their frontmatter.
 * @param {string} label
 * @param {string} directory
 */
const group = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

// https://astro.build/config
export default defineConfig({
	site: 'https://hrytsenko.github.io',
	base: '/llm-mechanisms',
	integrations: [
		starlight({
			title: 'LLM Mechanisms',
			description:
				'Fundamental mechanisms for building with models and agents, compared across Anthropic, OpenAI, and Google.',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			components: { PageTitle: './src/components/PageTitle.astro' },
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'Models',
					items: [
						{ label: 'Overview', slug: 'models' },
						group('Prompting', 'models/prompting'),
						group('Generation', 'models/generation'),
						group('Grounding', 'models/grounding'),
						group('Extension', 'models/extension'),
						group('Execution', 'models/execution'),
					],
				},
				{
					label: 'Agents',
					items: [
						{ label: 'Overview', slug: 'agents' },
						group('Core', 'agents/core'),
						group('Capability', 'agents/capability'),
						group('State', 'agents/state'),
						group('Control', 'agents/control'),
						group('Runtime', 'agents/runtime'),
						group('Insight', 'agents/insight'),
					],
				},
				{ label: 'Trends', slug: 'trends' },
			],
		}),
	],
});
