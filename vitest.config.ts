import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		exclude: [...configDefaults.exclude, '.claude/**'],
		// Tests drive Chrome, which runs about ten times slower on CI runners
		testTimeout: 30_000,
	},
})
